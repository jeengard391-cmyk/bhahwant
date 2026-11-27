"""
Bhagwant University Official Portal - Local Web & API Server
Zero-dependency Python 3 standard library server (http.server + sqlite3)
serving the official multi-view SPA and backing interactive admissions,
student results, portal authentication, notices, and contact inquiries.
"""

from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse, parse_qs, urlencode
import json
import os
import sqlite3
import datetime
import hashlib
import hmac
import mimetypes
import secrets
import socket

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
DB_PATH = Path("/tmp/university.db") if os.environ.get("VERCEL") else (BASE_DIR / "university.db")
DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
if DATABASE_URL.startswith("postgres://"):
    DATABASE_URL = "postgresql://" + DATABASE_URL[len("postgres://"):]
IS_POSTGRES = bool(DATABASE_URL)
HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8080"))


class DbCursor:
    def __init__(self, raw_cur):
        self._cur = raw_cur

    def _adapt(self, sql):
        if IS_POSTGRES:
            return sql.replace("?", "%s").replace("INTEGER PRIMARY KEY AUTOINCREMENT", "SERIAL PRIMARY KEY")
        return sql

    def execute(self, sql, params=()):
        self._cur.execute(self._adapt(sql), params)
        return self

    def executemany(self, sql, seq_params):
        self._cur.executemany(self._adapt(sql), seq_params)
        return self

    def insert_returning_id(self, sql, params=()):
        if IS_POSTGRES:
            self._cur.execute(self._adapt(sql) + " RETURNING id", params)
            return self._cur.fetchone()["id"]
        self._cur.execute(sql, params)
        return self._cur.lastrowid

    def fetchone(self):
        return self._cur.fetchone()

    def fetchall(self):
        return self._cur.fetchall()

    @property
    def rowcount(self):
        return self._cur.rowcount


class DbConn:
    def __init__(self, raw_conn):
        self._conn = raw_conn

    def cursor(self):
        return DbCursor(self._conn.cursor())

    def execute(self, sql, params=()):
        cur = self.cursor()
        cur.execute(sql, params)
        return cur

    def commit(self):
        self._conn.commit()

    def rollback(self):
        self._conn.rollback()

    def close(self):
        self._conn.close()


def get_db():
    if IS_POSTGRES:
        import psycopg
        from psycopg.rows import dict_row

        conn = psycopg.connect(DATABASE_URL, row_factory=dict_row)
        return DbConn(conn)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return DbConn(conn)


def init_db():
    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS admissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            reference_id TEXT UNIQUE NOT NULL,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            program_category TEXT NOT NULL,
            course_name TEXT NOT NULL,
            qualification TEXT NOT NULL,
            state TEXT NOT NULL,
            message TEXT,
            status TEXT NOT NULL DEFAULT 'Submitted',
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS contact_inquiries (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            department TEXT NOT NULL,
            subject TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS student_results (
            roll_number TEXT PRIMARY KEY,
            enrollment_no TEXT NOT NULL,
            student_name TEXT NOT NULL,
            father_name TEXT NOT NULL,
            birth_date TEXT NOT NULL DEFAULT '',
            program TEXT NOT NULL,
            semester TEXT NOT NULL,
            session TEXT NOT NULL,
            sgpa REAL NOT NULL,
            cgpa REAL NOT NULL,
            result_status TEXT NOT NULL,
            subjects_json TEXT NOT NULL
        )
        """
    )

    if IS_POSTGRES:
        cur.execute("ALTER TABLE student_results ADD COLUMN IF NOT EXISTS birth_date TEXT NOT NULL DEFAULT ''")
    else:
        cols = [r["name"] for r in cur.execute("PRAGMA table_info(student_results)").fetchall()]
        if "birth_date" not in cols:
            cur.execute("ALTER TABLE student_results ADD COLUMN birth_date TEXT NOT NULL DEFAULT ''")

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS notices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            category TEXT NOT NULL,
            published_date TEXT NOT NULL,
            summary TEXT NOT NULL,
            is_new INTEGER NOT NULL DEFAULT 1
        )
        """
    )

    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS sessions (
            token TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            role TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )

    # Results table starts empty; Admin publishes Roll Numbers and Birth Dates via Exam Cell portal.

    cur.execute("SELECT COUNT(*) AS cnt FROM notices")
    if cur.fetchone()["cnt"] == 0:
        sample_notices = [
            (
                "Admissions Open for Academic Session 2026–27 (UG, PG, Diploma & Ph.D)",
                "Admission",
                "2026-11-20",
                "Online applications are invited across Engineering, Management, Pharmacy, Law, Agriculture, and Doctoral programs. Merit scholarships up to 100% available.",
                1,
            ),
            (
                "Ph.D Entrance Examination (BU-PET) & Interview Schedule Released",
                "Research",
                "2026-11-15",
                "Eligible candidates for Doctoral Programs may download admit cards from the Student Portal. Exemption applies to UGC-NET / GATE / JRF qualifiers.",
                1,
            ),
            (
                "CUET (PG) 2026 Counseling & Document Verification Notice",
                "Admission",
                "2026-11-10",
                "Candidates applying under CUET (PG) quota are requested to report to the Admission Cell, Sikar Road Campus with original academic certificates.",
                0,
            ),
            (
                "Annual International Conference on Sustainable Innovation (ICSI-2026)",
                "Conference",
                "2026-11-04",
                "Call for papers open for faculty, research scholars, and industry delegates. Selected papers will be published in indexed proceedings.",
                0,
            ),
            (
                "Anti-Ragging Compliance & Student Welfare Undertaking Guidelines",
                "Statutory",
                "2026-10-28",
                "All newly admitted students must submit the UGC Anti-Ragging Affidavit online prior to hostel allotment and semester registration.",
                0,
            ),
        ]
        cur.executemany(
            "INSERT INTO notices (title, category, published_date, summary, is_new) VALUES (?, ?, ?, ?, ?)",
            sample_notices,
        )

    conn.commit()
    conn.close()


_DB_INITIALIZED = False


def ensure_db_ready():
    global _DB_INITIALIZED
    if not _DB_INITIALIZED:
        init_db()
        _DB_INITIALIZED = True


def _get_session_user(auth_header):
    if not auth_header.startswith("Bearer "):
        return None
    token = auth_header[7:].strip()
    if not token:
        return None
    conn = get_db()
    row = conn.execute("SELECT user_id, role FROM sessions WHERE token = ?", (token,)).fetchone()
    conn.close()
    return dict(row) if row else None


def _is_admin(auth_header):
    session = _get_session_user(auth_header)
    return bool(session and session.get("role") == "Admin")


def handle_api_request(method, path, query_string, auth_header, raw_body=b""):
    ensure_db_ready()
    qs = parse_qs(query_string)

    if method == "GET":
        if path == "/api/health":
            return 200, {"status": "ok", "service": "bhagwant-university-portal"}

        if path == "/api/notices":
            conn = get_db()
            rows = conn.execute(
                "SELECT id, title, category, published_date, summary, is_new FROM notices ORDER BY published_date DESC, id DESC"
            ).fetchall()
            conn.close()
            return 200, {"notices": [dict(r) for r in rows]}

        if path == "/api/results":
            if qs.get("list", [""])[0] == "1":
                if not _is_admin(auth_header):
                    return 403, {"error": "Admin authentication required. Only authorized Exam Cell Admin can publish or manage results."}
                conn = get_db()
                rows = conn.execute(
                    "SELECT roll_number, enrollment_no, student_name, birth_date, program, semester, session, sgpa, cgpa, result_status FROM student_results ORDER BY roll_number DESC"
                ).fetchall()
                conn.close()
                return 200, {"results": [dict(r) for r in rows]}

            roll = (qs.get("roll", [""])[0] or "").strip().upper()
            dob = (qs.get("dob", [""])[0] or "").strip().replace("-", "/")
            if not roll or not dob:
                return 400, {"error": "Please enter both Roll Number and Birth Date (DD/MM/YYYY)."}
            conn = get_db()
            row = conn.execute("SELECT * FROM student_results WHERE UPPER(roll_number) = ?", (roll,)).fetchone()
            conn.close()
            if not row or (row["birth_date"] and row["birth_date"].strip() != dob):
                return 404, {"error": "No result found matching that Roll Number and Birth Date (DD/MM/YYYY)."}
            data = dict(row)
            data["subjects"] = json.loads(data.pop("subjects_json"))
            return 200, {"result": data}

        if path == "/api/admissions":
            ref = (qs.get("ref", [""])[0] or "").strip().upper()
            conn = get_db()
            if ref:
                row = conn.execute("SELECT * FROM admissions WHERE UPPER(reference_id) = ?", (ref,)).fetchone()
                conn.close()
                if not row:
                    return 404, {"error": f"Application '{ref}' not found."}
                return 200, {"application": dict(row)}
            rows = conn.execute(
                "SELECT reference_id, full_name, course_name, program_category, status, created_at FROM admissions ORDER BY id DESC LIMIT 10"
            ).fetchall()
            conn.close()
            return 200, {"applications": [dict(r) for r in rows]}

        return 404, {"error": "API endpoint not found."}

    if method == "POST":
        try:
            body = json.loads(raw_body.decode("utf-8")) if raw_body else {}
        except Exception:
            return 400, {"error": "Invalid JSON payload."}

        if path == "/api/admissions":
            required = ["full_name", "email", "phone", "program_category", "course_name", "qualification", "state"]
            missing = [f for f in required if not str(body.get(f, "")).strip()]
            if missing:
                return 400, {"error": f"Missing required fields: {', '.join(missing)}"}

            ref_id = f"BU-2026-{secrets.randbelow(9000) + 1000}"
            created_at = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
            conn = get_db()
            conn.execute(
                """
                INSERT INTO admissions
                (reference_id, full_name, email, phone, program_category, course_name, qualification, state, message, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Application Received', ?)
                """,
                (
                    ref_id,
                    body["full_name"].strip(),
                    body["email"].strip(),
                    body["phone"].strip(),
                    body["program_category"].strip(),
                    body["course_name"].strip(),
                    body["qualification"].strip(),
                    body["state"].strip(),
                    str(body.get("message", "")).strip(),
                    created_at,
                ),
            )
            conn.commit()
            conn.close()
            return 201, {
                "message": "Admission application submitted successfully.",
                "reference_id": ref_id,
                "status": "Application Received",
                "created_at": created_at,
            }

        if path == "/api/contact":
            required = ["name", "email", "department", "subject", "message"]
            missing = [f for f in required if not str(body.get(f, "")).strip()]
            if missing:
                return 400, {"error": f"Missing required fields: {', '.join(missing)}"}

            created_at = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
            conn = get_db()
            cur = conn.cursor()
            inserted_id = cur.insert_returning_id(
                """
                INSERT INTO contact_inquiries (name, email, phone, department, subject, message, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    body["name"].strip(),
                    body["email"].strip(),
                    str(body.get("phone", "")).strip(),
                    body["department"].strip(),
                    body["subject"].strip(),
                    body["message"].strip(),
                    created_at,
                ),
            )
            ticket_id = f"INQ-{inserted_id:04d}"
            conn.commit()
            conn.close()
            return 201, {
                "message": "Your inquiry has been logged with the University Helpdesk.",
                "ticket_id": ticket_id,
                "created_at": created_at,
            }

        if path == "/api/results":
            if not _is_admin(auth_header):
                return 403, {"error": "Admin authentication required. Only authorized Exam Cell Admin can publish or manage results."}
            records = body.get("records") if isinstance(body.get("records"), list) else [body]
            if not records:
                return 400, {"error": "No result records provided."}

            required = ["roll_number", "enrollment_no", "student_name", "father_name", "birth_date", "program", "semester", "session", "sgpa", "cgpa", "result_status"]
            conn = get_db()
            cur = conn.cursor()
            saved = []
            try:
                for idx, rec in enumerate(records, start=1):
                    missing = [f for f in required if not str(rec.get(f, "")).strip()]
                    subjects = rec.get("subjects")
                    if missing or not isinstance(subjects, list) or len(subjects) == 0:
                        conn.rollback()
                        conn.close()
                        return 400, {"error": f"Record #{idx}: missing fields ({', '.join(missing)}) or subjects list."}
                    roll = str(rec["roll_number"]).strip().upper()
                    dob = str(rec["birth_date"]).strip().replace("-", "/")
                    cur.execute(
                        """
                        INSERT INTO student_results
                        (roll_number, enrollment_no, student_name, father_name, birth_date, program, semester, session, sgpa, cgpa, result_status, subjects_json)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                        ON CONFLICT(roll_number) DO UPDATE SET
                            enrollment_no=excluded.enrollment_no,
                            student_name=excluded.student_name,
                            father_name=excluded.father_name,
                            birth_date=excluded.birth_date,
                            program=excluded.program,
                            semester=excluded.semester,
                            session=excluded.session,
                            sgpa=excluded.sgpa,
                            cgpa=excluded.cgpa,
                            result_status=excluded.result_status,
                            subjects_json=excluded.subjects_json
                        """,
                        (
                            roll,
                            str(rec["enrollment_no"]).strip(),
                            str(rec["student_name"]).strip(),
                            str(rec["father_name"]).strip(),
                            dob,
                            str(rec["program"]).strip(),
                            str(rec["semester"]).strip(),
                            str(rec["session"]).strip(),
                            float(rec["sgpa"]),
                            float(rec["cgpa"]),
                            str(rec["result_status"]).strip().upper(),
                            json.dumps(subjects),
                        ),
                    )
                    saved.append(roll)
                conn.commit()
            except ValueError:
                conn.rollback()
                conn.close()
                return 400, {"error": "SGPA, CGPA, and subject marks must be valid numbers."}
            conn.close()
            return 201, {
                "message": f"Published {len(saved)} student result(s) successfully.",
                "roll_numbers": saved,
            }

        if path == "/api/login":
            user_id = str(body.get("username", "")).strip().upper()
            password = str(body.get("password", "")).strip()
            admin_id = os.environ.get("ADMIN_USERNAME", "RAKESH_123").strip().upper()
            env_admin_password = os.environ.get("ADMIN_PASSWORD", "")
            default_admin_salt = "32e466c24d79b629cd14fa92da4efb75"
            default_admin_hash = "76493619a0bb5b4fb89a4ba3d9cf550015ff2d2ccd3fe3c36db3e6615b98b9cf"

            def verify_admin_pw(pw):
                if env_admin_password:
                    return hmac.compare_digest(pw, env_admin_password)
                dk = hashlib.pbkdf2_hmac("sha256", pw.encode("utf-8"), bytes.fromhex(default_admin_salt), 100_000).hex()
                return hmac.compare_digest(dk, default_admin_hash)

            portal_users = {
                admin_id: {
                    "id": admin_id,
                    "name": "Controller of Examinations",
                    "role": "Admin",
                    "program": "University Examination & Result Cell",
                    "semester": "Academic Session 2026–27",
                    "attendance": "Full Admin Access",
                    "fee_status": "N/A",
                    "hostel": "Administrative Block, Room 102",
                    "mentor": "Registrar & Vice Chancellor Office",
                },
            }

            is_valid = user_id == admin_id and bool(password) and verify_admin_pw(password)
            if not is_valid:
                student_pw = os.environ.get("STUDENT_PORTAL_PASSWORD", "")
                faculty_pw = os.environ.get("FACULTY_PORTAL_PASSWORD", "")
                if user_id == "BU2024001" and student_pw and hmac.compare_digest(password, student_pw):
                    portal_users["BU2024001"] = {
                        "id": "BU2024001",
                        "name": "Aarav Sharma",
                        "role": "Student",
                        "program": "B.Tech Computer Science & Engineering",
                        "semester": "Semester IV",
                        "attendance": "89.4%",
                        "fee_status": "Paid (2026–27 Odd Sem)",
                        "hostel": "Tagore Bhawan, Room 214",
                        "mentor": "Dr. R. K. Joshi (Assoc. Professor, CSE)",
                    }
                    is_valid = True
                elif user_id == "FACULTY01" and faculty_pw and hmac.compare_digest(password, faculty_pw):
                    portal_users["FACULTY01"] = {
                        "id": "FACULTY01",
                        "name": "Prof. Dr. Sunita Rathore",
                        "role": "Faculty",
                        "program": "School of Engineering & Technology",
                        "semester": "Academic Session 2026–27",
                        "attendance": "Active Faculty",
                        "fee_status": "N/A",
                        "hostel": "Faculty Quarters B-12",
                        "mentor": "Dean, Academic Affairs",
                    }
                    is_valid = True

            if is_valid:
                token = secrets.token_hex(24)
                created_at = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
                conn = get_db()
                conn.execute(
                    "INSERT INTO sessions (token, user_id, role, created_at) VALUES (?, ?, ?, ?)",
                    (token, user_id, portal_users[user_id]["role"], created_at),
                )
                conn.commit()
                conn.close()
                return 200, {"token": token, "user": portal_users[user_id]}
            return 401, {"error": "Invalid University ID or Password."}

        if path == "/api/logout":
            if auth_header.startswith("Bearer "):
                token = auth_header[7:].strip()
                conn = get_db()
                conn.execute("DELETE FROM sessions WHERE token = ?", (token,))
                conn.commit()
                conn.close()
            return 200, {"message": "Signed out."}

        return 404, {"error": "API endpoint not found."}

    if method == "DELETE":
        if path == "/api/results":
            if not _is_admin(auth_header):
                return 403, {"error": "Admin authentication required. Only authorized Exam Cell Admin can publish or manage results."}
            roll = (qs.get("roll", [""])[0] or "").strip().upper()
            if not roll:
                return 400, {"error": "Roll number is required."}
            conn = get_db()
            cur = conn.cursor()
            cur.execute("DELETE FROM student_results WHERE UPPER(roll_number) = ?", (roll,))
            deleted = cur.rowcount
            conn.commit()
            conn.close()
            if deleted == 0:
                return 404, {"error": f"Roll Number '{roll}' not found."}
            return 200, {"message": f"Deleted result for {roll}."}
        return 404, {"error": "API endpoint not found."}

    return 404, {"error": "Method not allowed."}


_MIME_OVERRIDES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".svg": "image/svg+xml",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
}

_HTTP_STATUS = {
    200: "200 OK",
    201: "201 Created",
    400: "400 Bad Request",
    401: "401 Unauthorized",
    403: "403 Forbidden",
    404: "404 Not Found",
}


def wsgi_app(environ, start_response):
    """WSGI entrypoint compatible with PythonAnywhere, Vercel, Gunicorn, and uWSGI."""
    ensure_db_ready()
    method = environ.get("REQUEST_METHOD", "GET").upper()
    path = environ.get("PATH_INFO", "/") or "/"
    query_string = environ.get("QUERY_STRING", "")
    auth_header = environ.get("HTTP_AUTHORIZATION", "")

    qs_tmp = parse_qs(query_string, keep_blank_values=True)
    api_sub = (qs_tmp.pop("__api_path", [""])[0] or "").lstrip("/")
    if api_sub:
        path = "/api/" + api_sub
        query_string = urlencode(qs_tmp, doseq=True)
    elif path in ("/api/index.py", "/api/index"):
        req_uri = environ.get("REQUEST_URI", "")
        if req_uri.startswith("/api/"):
            req_parsed = urlparse(req_uri)
            path = req_parsed.path
            if not query_string:
                query_string = req_parsed.query

    if path.startswith("/api/"):
        try:
            length = int(environ.get("CONTENT_LENGTH") or 0)
        except ValueError:
            length = 0
        raw_body = environ["wsgi.input"].read(min(length, 1_000_000)) if length > 0 else b""
        status_code, payload = handle_api_request(method, path, query_string, auth_header, raw_body)
        body = json.dumps(payload).encode("utf-8")
        start_response(
            _HTTP_STATUS.get(status_code, f"{status_code} OK"),
            [
                ("Content-Type", "application/json; charset=utf-8"),
                ("Content-Length", str(len(body))),
                ("Cache-Control", "no-store"),
            ],
        )
        return [body]

    rel = path.lstrip("/") or "index.html"
    public_root = PUBLIC_DIR.resolve()
    target = (public_root / rel).resolve()
    if not str(target).startswith(str(public_root)) or not target.is_file():
        if path.startswith("/assets/"):
            not_found = b"Not found"
            start_response("404 Not Found", [("Content-Type", "text/plain"), ("Content-Length", str(len(not_found)))])
            return [not_found]
        target = public_root / "index.html"

    content = target.read_bytes()
    ctype = _MIME_OVERRIDES.get(target.suffix.lower()) or mimetypes.guess_type(str(target))[0] or "application/octet-stream"
    start_response(
        "200 OK",
        [
            ("Content-Type", ctype),
            ("Content-Length", str(len(content))),
            ("Cache-Control", "no-store"),
        ],
    )
    return [content]


class UniversityHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status_code, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _dispatch_api(self, method):
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw_body = self.rfile.read(min(length, 1_000_000)) if length > 0 else b""
        status_code, payload = handle_api_request(
            method,
            parsed.path,
            parsed.query,
            self.headers.get("Authorization", ""),
            raw_body,
        )
        self._send_json(status_code, payload)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/"):
            return self._dispatch_api("GET")
        target = PUBLIC_DIR / parsed.path.lstrip("/")
        if parsed.path != "/" and not target.exists() and not parsed.path.startswith("/assets/"):
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        return self._dispatch_api("POST")

    def do_DELETE(self):
        return self._dispatch_api("DELETE")


def get_lan_ip():
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.connect(("8.8.8.8", 80))
        ip = sock.getsockname()[0]
        sock.close()
        return ip
    except Exception:
        return "127.0.0.1"


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), UniversityHandler)
    lan_ip = get_lan_ip()
    print(f"Database Engine: {'PostgreSQL (Persistent Cloud)' if IS_POSTGRES else f'SQLite ({DB_PATH.name})'}")
    print(f"Bhagwant University Portal (Local):   http://127.0.0.1:{PORT}")
    print(f"Bhagwant University Portal (Network): http://{lan_ip}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
