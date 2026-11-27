import { PROGRAMS } from "./data.js";
import {
  esc,
  renderHeader,
  renderFooter,
  openModal,
  closeModal,
  openStatutoryDoc,
  showToast,
} from "./components.js";
import {
  renderHomePage,
  renderAboutPage,
  renderAcademicsPage,
  renderProgramCards,
  renderAdmissionPage,
  renderResultsPage,
  renderUploadResultPage,
  renderLoginPage,
  renderNoticesPage,
  renderFacilitiesPage,
  renderResearchPage,
  renderGalleryPage,
  renderContactPage,
} from "./pages.js";

let cachedNotices = [];
let authToken = sessionStorage.getItem("bu_auth_token") || "";
let currentUser = (() => {
  try {
    return JSON.parse(sessionStorage.getItem("bu_auth_user") || "null");
  } catch {
    return null;
  }
})();
let heroTimer = null;

async function fetchJson(url, options = {}) {
  const headers = new Headers(options.headers || {});
  if (authToken && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${authToken}`);
  }
  const res = await fetch(url, { ...options, headers });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }
  return data;
}

function parseRoute() {
  const pathname = (window.location.pathname || "/").toLowerCase();
  const rawHash = window.location.hash || "";
  if ((pathname === "/admin" || pathname.startsWith("/admin/")) && (!rawHash || rawHash === "#/")) {
    return { path: "#/admin", params: new URLSearchParams(window.location.search || "") };
  }
  const effective = rawHash || "#/";
  const [pathPart, queryPart] = effective.split("?");
  const params = new URLSearchParams(queryPart || "");
  return { path: pathPart || "#/", params };
}

async function ensureNotices() {
  if (cachedNotices.length > 0) return cachedNotices;
  try {
    const data = await fetchJson("/api/notices");
    cachedNotices = data.notices || [];
  } catch {
    cachedNotices = [];
  }
  return cachedNotices;
}

function initHeroCarousel() {
  clearInterval(heroTimer);
  const slides = Array.from(document.querySelectorAll(".hero-slide"));
  const dots = Array.from(document.querySelectorAll(".hero-dot"));
  if (slides.length === 0) return;

  let current = 0;
  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  };

  document.getElementById("hero-prev")?.addEventListener("click", () => goTo(current - 1));
  document.getElementById("hero-next")?.addEventListener("click", () => goTo(current + 1));
  dots.forEach((d) => d.addEventListener("click", () => goTo(Number(d.dataset.dot))));

  heroTimer = setInterval(() => goTo(current + 1), 6000);
}

function initStatsCounter() {
  const els = document.querySelectorAll(".stat-number[data-target]");
  if (!els.length) return;
  const animate = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1100;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const val = Math.floor(progress * target);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) animate(e.target);
        });
      },
      { threshold: 0.25 }
    );
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach(animate);
  }
}

function bindHomeEvents() {
  initHeroCarousel();
  initStatsCounter();
  document.getElementById("open-campus-tour")?.addEventListener("click", () => {
    openModal(
      "Virtual Campus Tour — Bhagwant University Ajmer",
      `
        <div style="display:grid;gap:14px;">
          <img src="/assets/images/hero-campus.jpg" alt="Main Campus Block" style="width:100%;height:260px;object-fit:cover;border-radius:3px;" />
          <p style="margin:0;color:#1f2937;">
            Welcome to our lush green campus on Sikar Road, Ajmer. Highlights include smart multimedia classrooms,
            our 75,000-volume Central Digital Library, specialized Engineering &amp; Pharmacy labs, separate hostels,
            and vibrant student activity centers.
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <img src="/assets/images/campus-library.jpg" alt="Library" style="height:120px;width:100%;object-fit:cover;border-radius:3px;" />
            <img src="/assets/images/campus-lab.jpg" alt="Research Lab" style="height:120px;width:100%;object-fit:cover;border-radius:3px;" />
          </div>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <a href="#/gallery" class="btn btn-outline-navy btn-sm" id="tour-gallery-btn">Open Photo Gallery</a>
            <a href="#/admission" class="btn btn-gold btn-sm" id="tour-apply-btn">Book Campus Visit / Apply</a>
          </div>
        </div>
      `
    );
    document.getElementById("tour-gallery-btn")?.addEventListener("click", closeModal);
    document.getElementById("tour-apply-btn")?.addEventListener("click", closeModal);
  });
}

function bindAcademicsEvents(initialCat) {
  let activeCat = initialCat;
  const grid = document.getElementById("programs-grid");
  const search = document.getElementById("program-search");
  const pills = document.querySelectorAll("#program-filter-pills .filter-pill");

  const refresh = () => {
    grid.innerHTML = renderProgramCards(PROGRAMS, activeCat, search?.value || "");
  };

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCat = pill.dataset.cat;
      pills.forEach((p) => p.classList.toggle("active", p === pill));
      refresh();
    });
  });

  search?.addEventListener("input", refresh);
}

function bindAdmissionEvents() {
  const form = document.getElementById("admission-form");
  const resultBox = document.getElementById("admission-result");

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetchJson("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      resultBox.innerHTML = `
        <div style="padding:16px;background:#dcfce7;border:1px solid #86efac;border-radius:4px;color:#14532d;">
          <strong>Application Submitted Successfully!</strong><br/>
          Reference ID: <strong>${esc(res.reference_id)}</strong> (${esc(res.status)})<br/>
          <small>Save this Reference ID to track your application status anytime.</small>
        </div>
      `;
      document.getElementById("track-ref-input").value = res.reference_id;
      showToast(`Application received: ${res.reference_id}`);
      form.reset();
    } catch (err) {
      resultBox.innerHTML = `<div style="padding:12px;background:#fee2e2;color:#991b1b;border-radius:4px;">${esc(err.message)}</div>`;
    }
  });

  const trackForm = document.getElementById("track-app-form");
  const trackResult = document.getElementById("track-app-result");
  trackForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const ref = document.getElementById("track-ref-input").value.trim();
    if (!ref) return;
    try {
      const data = await fetchJson(`/api/admissions?ref=${encodeURIComponent(ref)}`);
      const app = data.application;
      trackResult.innerHTML = `
        <div style="padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:4px;font-size:13.5px;">
          <strong>${esc(app.full_name)}</strong> (${esc(app.reference_id)})<br/>
          Course: ${esc(app.course_name)}<br/>
          Status: <span class="status-pill status-pass">${esc(app.status)}</span>
        </div>
      `;
    } catch (err) {
      trackResult.innerHTML = `<div style="color:#991b1b;font-size:13px;">${esc(err.message)}</div>`;
    }
  });
}

function bindResultsEvents(initialRoll = "", initialDob = "") {
  const form = document.getElementById("result-lookup-form");
  const rollInput = document.getElementById("result-roll-input");
  const dobInput = document.getElementById("result-dob-input");
  const output = document.getElementById("result-output");

  const lookup = async (roll, dob) => {
    try {
      const data = await fetchJson(`/api/results?roll=${encodeURIComponent(roll)}&dob=${encodeURIComponent(dob)}`);
      const r = data.result;
      output.innerHTML = `
        <div style="border:2px solid var(--navy);border-radius:4px;padding:20px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--gold);padding-bottom:12px;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
            <div>
              <h3 style="margin:0;">BHAGWANT UNIVERSITY AJMER — PROVISIONAL MARKSHEET</h3>
              <small>${esc(r.session)} • ${esc(r.program)} (${esc(r.semester)})</small>
            </div>
            <span class="status-pill status-pass">${esc(r.result_status)}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-bottom:16px;font-size:13.5px;">
            <div><strong>Student Name:</strong> ${esc(r.student_name)}</div>
            <div><strong>Father's Name:</strong> ${esc(r.father_name)}</div>
            <div><strong>Roll Number:</strong> ${esc(r.roll_number)}</div>
            <div><strong>Enrollment No:</strong> ${esc(r.enrollment_no)}</div>
            <div><strong>Birth Date:</strong> ${esc(r.birth_date || dob)}</div>
          </div>
          <table class="data-table">
            <thead><tr><th>Code</th><th>Subject Name</th><th>Max</th><th>Obtained</th><th>Grade</th></tr></thead>
            <tbody>
              ${r.subjects
                .map(
                  (s) =>
                    `<tr><td>${esc(s.code)}</td><td>${esc(s.name)}</td><td>${esc(s.max)}</td><td><strong>${esc(s.obt)}</strong></td><td>${esc(s.grade)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;flex-wrap:wrap;gap:10px;">
            <div><strong>SGPA:</strong> ${esc(r.sgpa)} &nbsp;|&nbsp; <strong>CGPA:</strong> ${esc(r.cgpa)}</div>
            <button type="button" class="btn btn-outline-navy btn-sm" onclick="window.print()">Print Marksheet</button>
          </div>
        </div>
      `;
    } catch (err) {
      output.innerHTML = `<div style="padding:12px;background:#fee2e2;color:#991b1b;border-radius:4px;">${esc(err.message)}</div>`;
    }
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    lookup(rollInput.value, dobInput.value);
  });

  if (initialRoll && initialDob && rollInput && dobInput) {
    rollInput.value = initialRoll;
    dobInput.value = initialDob;
    lookup(initialRoll, initialDob);
  }
}

function bindUploadResultEvents() {
  const container = document.getElementById("subjects-container");
  const addBtn = document.getElementById("add-subject-row");
  const form = document.getElementById("upload-result-form");
  const feedback = document.getElementById("upload-result-feedback");
  const listBox = document.getElementById("published-results-list");

  const addSubjectRow = (code = "", name = "", max = 100, obt = "", grade = "A") => {
    const row = document.createElement("div");
    row.className = "subject-row";
    row.style.cssText = "display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) 54px 54px 48px 32px;gap:6px;align-items:center;width:100%;";
    row.innerHTML = `
      <input class="sub-code" placeholder="Code" value="${esc(code)}" required style="width:100%;min-width:0;padding:8px;border:1px solid #cbd5e1;border-radius:3px;" />
      <input class="sub-name" placeholder="Subject Name" value="${esc(name)}" required style="width:100%;min-width:0;padding:8px;border:1px solid #cbd5e1;border-radius:3px;" />
      <input class="sub-max" type="number" placeholder="Max" value="${esc(max)}" required style="width:100%;min-width:0;padding:8px 6px;border:1px solid #cbd5e1;border-radius:3px;" />
      <input class="sub-obt" type="number" placeholder="Obt" value="${esc(obt)}" required style="width:100%;min-width:0;padding:8px 6px;border:1px solid #cbd5e1;border-radius:3px;" />
      <input class="sub-grade" placeholder="Grade" value="${esc(grade)}" required style="width:100%;min-width:0;padding:8px 6px;border:1px solid #cbd5e1;border-radius:3px;" />
      <button type="button" class="filter-pill remove-sub-btn" title="Remove" style="padding:6px 0;width:32px;text-align:center;">&times;</button>
    `;
    row.querySelector(".remove-sub-btn").addEventListener("click", () => {
      if (container.children.length > 1) row.remove();
    });
    container.appendChild(row);
  };

  addSubjectRow("SUB-101", "Core Subject I", 100, 85, "A+");
  addSubjectRow("SUB-102", "Core Subject II", 100, 80, "A");
  addSubjectRow("SUB-103", "Practical / Lab", 100, 90, "O");

  addBtn?.addEventListener("click", () => addSubjectRow());

  const loadPublishedList = async () => {
    try {
      const data = await fetchJson("/api/results?list=1");
      if (!data.results?.length) {
        listBox.innerHTML = "<p>No results published yet.</p>";
        return;
      }
      listBox.innerHTML = `
        <table class="data-table">
          <thead><tr><th>Roll No</th><th>Name</th><th>SGPA</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${data.results
              .map(
                (r) => `
              <tr>
                <td><strong>${esc(r.roll_number)}</strong></td>
                <td>${esc(r.student_name)}</td>
                <td>${esc(r.sgpa)}</td>
                <td><span class="status-pill status-pass">${esc(r.result_status)}</span></td>
                <td style="display:flex;gap:6px;">
                  <a href="#/students/results?roll=${encodeURIComponent(r.roll_number)}&dob=${encodeURIComponent(r.birth_date || "")}" class="btn btn-outline-navy btn-sm">View</a>
                  <button type="button" class="filter-pill delete-result-btn" data-roll="${esc(r.roll_number)}" style="color:#991b1b;border-color:#fca5a5;">Del</button>
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      `;
      listBox.querySelectorAll(".delete-result-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
          try {
            await fetchJson(`/api/results?roll=${encodeURIComponent(btn.dataset.roll)}`, { method: "DELETE" });
            showToast(`Deleted result ${btn.dataset.roll}`);
            loadPublishedList();
          } catch (err) {
            showToast(err.message);
          }
        });
      });
    } catch (err) {
      listBox.innerHTML = `<p style="color:#991b1b;">${esc(err.message || "Could not load published results.")}</p>`;
    }
  };

  loadPublishedList();

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form).entries());
    const subjects = Array.from(container.querySelectorAll(".subject-row")).map((row) => ({
      code: row.querySelector(".sub-code").value.trim(),
      name: row.querySelector(".sub-name").value.trim(),
      max: Number(row.querySelector(".sub-max").value),
      obt: Number(row.querySelector(".sub-obt").value),
      grade: row.querySelector(".sub-grade").value.trim(),
    }));
    try {
      const res = await fetchJson("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fd, subjects }),
      });
      const roll = res.roll_numbers[0];
      const dob = fd.birth_date || "";
      feedback.innerHTML = `
        <div style="padding:14px;background:#dcfce7;color:#14532d;border-radius:4px;">
          <strong>${esc(res.message)}</strong><br/>
          <a href="#/students/results?roll=${encodeURIComponent(roll)}&dob=${encodeURIComponent(dob)}" style="text-decoration:underline;font-weight:700;">View Marksheet for ${esc(roll)} &rarr;</a>
        </div>
      `;
      showToast(`Result published for ${roll}`);
      loadPublishedList();
    } catch (err) {
      feedback.innerHTML = `<div style="padding:12px;background:#fee2e2;color:#991b1b;border-radius:4px;">${esc(err.message)}</div>`;
    }
  });

  document.getElementById("download-sample-csv")?.addEventListener("click", () => {
    const csv = [
      "roll_number,enrollment_no,student_name,father_name,birth_date,program,semester,session,sgpa,cgpa,result_status,subject_code,subject_name,max,obt,grade",
      "BU2026101,BU/AJM/2026/2101,Kavita Singh,Ramesh Singh,12/05/2005,B.Tech Computer Science & Engineering,Semester II,Nov 2026,8.80,8.75,PASS,BCS-201,Data Structures,100,88,A+",
      "BU2026101,BU/AJM/2026/2101,Kavita Singh,Ramesh Singh,12/05/2005,B.Tech Computer Science & Engineering,Semester II,Nov 2026,8.80,8.75,PASS,BCS-202,Discrete Mathematics,100,86,A+",
      "BU2026102,BU/AJM/2026/2102,Vikram Patel,Mahesh Patel,19/09/2003,Master of Business Administration (MBA),Semester II,Nov 2026,8.45,8.30,PASS,MBA-201,Financial Management,100,84,A",
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "bhagwant_results_sample.csv";
    a.click();
  });

  document.getElementById("upload-csv-btn")?.addEventListener("click", async () => {
    const fileInput = document.getElementById("csv-result-file");
    const csvFeedback = document.getElementById("csv-upload-feedback");
    const file = fileInput?.files?.[0];
    if (!file) {
      csvFeedback.innerHTML = `<div style="color:#991b1b;font-size:13px;">Please select a .csv file first.</div>`;
      return;
    }
    const text = await file.text();
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      csvFeedback.innerHTML = `<div style="color:#991b1b;font-size:13px;">CSV file must contain header and at least one row.</div>`;
      return;
    }
    const grouped = new Map();
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map((c) => c.trim());
      if (cols.length < 16) continue;
      const [roll, enroll, name, father, dob, program, sem, session, sgpa, cgpa, status, subCode, subName, maxM, obtM, grade] = cols;
      if (!grouped.has(roll)) {
        grouped.set(roll, {
          roll_number: roll,
          enrollment_no: enroll,
          student_name: name,
          father_name: father,
          birth_date: dob,
          program,
          semester: sem,
          session,
          sgpa: Number(sgpa),
          cgpa: Number(cgpa),
          result_status: status,
          subjects: [],
        });
      }
      grouped.get(roll).subjects.push({
        code: subCode,
        name: subName,
        max: Number(maxM),
        obt: Number(obtM),
        grade,
      });
    }
    try {
      const res = await fetchJson("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records: Array.from(grouped.values()) }),
      });
      csvFeedback.innerHTML = `<div style="padding:10px;background:#dcfce7;color:#14532d;border-radius:4px;font-size:13px;">${esc(res.message)}</div>`;
      showToast(res.message);
      loadPublishedList();
    } catch (err) {
      csvFeedback.innerHTML = `<div style="padding:10px;background:#fee2e2;color:#991b1b;border-radius:4px;font-size:13px;">${esc(err.message)}</div>`;
    }
  });
}

function bindLoginEvents() {
  document.getElementById("logout-btn")?.addEventListener("click", async () => {
    try {
      await fetchJson("/api/logout", { method: "POST" });
    } catch {
      // ignore logout network errors
    }
    authToken = "";
    currentUser = null;
    sessionStorage.removeItem("bu_auth_token");
    sessionStorage.removeItem("bu_auth_user");
    showToast("Signed out from portal.");
    renderApp();
  });

  document.getElementById("portal-login-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target).entries());
    try {
      const data = await fetchJson("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      authToken = data.token;
      currentUser = data.user;
      sessionStorage.setItem("bu_auth_token", authToken);
      sessionStorage.setItem("bu_auth_user", JSON.stringify(currentUser));
      showToast(`Welcome back, ${currentUser.name}`);
      renderApp();
    } catch (err) {
      document.getElementById("login-error").innerHTML = `<div style="padding:10px;background:#fee2e2;color:#991b1b;border-radius:4px;font-size:13.5px;">${esc(err.message)}</div>`;
    }
  });
}

function bindContactEvents() {
  const form = document.getElementById("contact-form");
  const out = document.getElementById("contact-result");
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetchJson("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      out.innerHTML = `<div style="padding:14px;background:#dcfce7;color:#14532d;border-radius:4px;"><strong>${esc(res.message)}</strong> Ticket ID: <strong>${esc(res.ticket_id)}</strong></div>`;
      showToast(`Inquiry logged: ${res.ticket_id}`);
      form.reset();
    } catch (err) {
      out.innerHTML = `<div style="padding:12px;background:#fee2e2;color:#991b1b;border-radius:4px;">${esc(err.message)}</div>`;
    }
  });
}

function bindGalleryEvents() {
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      openModal(
        card.dataset.galleryTitle,
        `<img src="${esc(card.dataset.galleryImg)}" alt="${esc(card.dataset.galleryTitle)}" style="width:100%;border-radius:4px;" />`
      );
    });
  });
}

async function renderApp() {
  const { path, params } = parseRoute();
  const notices = await ensureNotices();

  document.getElementById("site-header").innerHTML = renderHeader(path, notices);
  document.getElementById("site-footer").innerHTML = renderFooter();

  // Mobile nav & footer statutory doc triggers
  document.getElementById("mobile-nav-toggle")?.addEventListener("click", () => {
    document.getElementById("main-nav-list")?.classList.toggle("open");
  });
  document.querySelectorAll("[data-doc]").forEach((btn) => {
    btn.addEventListener("click", () => openStatutoryDoc(btn.dataset.doc));
  });

  const root = document.getElementById("page-root");
  clearInterval(heroTimer);

  if (path === "#/" || path === "#/home") {
    root.innerHTML = renderHomePage();
    bindHomeEvents();
  } else if (path === "#/about" || path === "#/administration" || path === "#/aiu" || path === "#/accreditation") {
    root.innerHTML = renderAboutPage(path.replace("#/", ""));
  } else if (path.startsWith("#/academics")) {
    const cat = path.split("/")[2] || "all";
    root.innerHTML = renderAcademicsPage(cat);
    bindAcademicsEvents(cat);
  } else if (path.startsWith("#/admission")) {
    const sub = path.split("/")[2] || "";
    root.innerHTML = renderAdmissionPage(params.get("course") || "", params.get("cat") || "", sub);
    bindAdmissionEvents();
  } else if (path === "#/students/results") {
    root.innerHTML = renderResultsPage();
    bindResultsEvents(params.get("roll") || "", params.get("dob") || "");
  } else if (path === "#/admin" || path === "#/admin/upload-result") {
    if (currentUser?.role === "Admin" && authToken) {
      root.innerHTML = renderUploadResultPage(currentUser);
      bindUploadResultEvents();
      bindLoginEvents();
    } else {
      root.innerHTML = renderLoginPage(null);
      bindLoginEvents();
    }
  } else if (path === "#/students/notices") {
    root.innerHTML = renderNoticesPage(notices);
  } else if (path === "#/students/facilities") {
    root.innerHTML = renderFacilitiesPage();
  } else if (path === "#/research" || path === "#/conferences") {
    root.innerHTML = renderResearchPage(path.replace("#/", ""));
  } else if (path === "#/gallery") {
    root.innerHTML = renderGalleryPage();
    bindGalleryEvents();
  } else if (path === "#/contact") {
    root.innerHTML = renderContactPage();
    bindContactEvents();
  } else {
    root.innerHTML = renderHomePage();
    bindHomeEvents();
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("modal-close")?.addEventListener("click", closeModal);
document.getElementById("modal-backdrop")?.addEventListener("click", (e) => {
  if (e.target.id === "modal-backdrop") closeModal();
});
window.addEventListener("hashchange", () => {
  if ((window.location.pathname || "/").toLowerCase().startsWith("/admin") && window.location.hash && window.location.hash !== "#/admin") {
    window.history.replaceState(null, "", "/" + window.location.hash);
  }
  renderApp();
});
window.addEventListener("DOMContentLoaded", renderApp);
