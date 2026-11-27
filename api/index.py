"""Vercel Serverless Python WSGI entrypoint for Bhagwant University Portal."""

from pathlib import Path
import sys

ROOT_DIR = Path(__file__).resolve().parent.parent
if str(ROOT_DIR) not in sys.path:
    sys.path.insert(0, str(ROOT_DIR))

from server import wsgi_app as application
app = application
