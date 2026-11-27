import { UNIVERSITY, STATUTORY_DOCS } from "./data.js";

export function esc(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function emblemSvg(size = 56) {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="40" cy="40" r="38" fill="#002147" stroke="#fdc800" stroke-width="3"/>
    <circle cx="40" cy="40" r="31" stroke="rgba(253,200,0,0.45)" stroke-width="1.2" stroke-dasharray="3 2"/>
    <path d="M22 46C22 36 30 28 40 24C50 28 58 36 58 46" stroke="#fdc800" stroke-width="2.2" fill="rgba(253,200,0,0.12)"/>
    <path d="M25 46H55V53C46 50 34 50 25 53V46Z" fill="#ffffff"/>
    <path d="M40 20V46" stroke="#fdc800" stroke-width="2"/>
    <circle cx="40" cy="17" r="4" fill="#a81c24" stroke="#fdc800" stroke-width="1.5"/>
    <text x="40" y="65" text-anchor="middle" fill="#fdc800" font-size="8.5" font-weight="700" font-family="Roboto, sans-serif">BU AJMER</text>
  </svg>`;
}

export const ICONS = {
  pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  mail: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`,
  phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  user: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  gradCap: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  users: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  book: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  play: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
  chevronDown: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>`,
};

export function renderHeader(currentPath, notices = []) {
  const isActive = (prefix) => (currentPath === prefix || (prefix !== "#/" && currentPath.startsWith(prefix)) ? "active" : "");
  const latestNotice = notices[0] || {
    title: "Admissions Open for Session 2026–27 (UG, PG, Diploma & Ph.D) – Merit Scholarships Available",
  };

  return `
    <div id="tophead">
      <div class="container tophead-inner">
        <div class="tophead-left">
          <span class="top-info-item">${ICONS.pin} ${esc(UNIVERSITY.address)}</span>
          <span class="top-info-item">${ICONS.mail} <a href="mailto:${esc(UNIVERSITY.email)}">${esc(UNIVERSITY.email)}</a></span>
        </div>
        <div class="tophead-right">
          <a href="#/login" class="top-login-link">${ICONS.user} Login / Portal</a>
          <div class="social-row" aria-label="Social Media">
            <a href="#/contact" class="social-icon" title="Facebook">f</a>
            <a href="#/contact" class="social-icon" title="X / Twitter">𝕏</a>
            <a href="#/contact" class="social-icon" title="LinkedIn">in</a>
            <a href="#/gallery" class="social-icon" title="YouTube">▶</a>
          </div>
        </div>
      </div>
    </div>

    <div class="brand-row">
      <div class="container brand-row-inner">
        <a href="#/" class="brand-logo-link">
          ${emblemSvg(56)}
          <div class="brand-wordmark">
            <span class="brand-name">BHAGWANT UNIVERSITY</span>
            <span class="brand-sub">${esc(UNIVERSITY.tagline)}</span>
          </div>
        </a>
        <div class="brand-right">
          <div class="brand-contact-pill">
            <span class="icon-circle">${ICONS.mail}</span>
            <div>
              <small>Official Email</small>
              <strong><a href="mailto:${esc(UNIVERSITY.email)}">${esc(UNIVERSITY.email)}</a></strong>
            </div>
          </div>
          <div class="brand-contact-pill">
            <span class="icon-circle">${ICONS.phone}</span>
            <div>
              <small>Admission Helpline</small>
              <strong>${esc(UNIVERSITY.phone)}</strong>
            </div>
          </div>
          <a href="#/admission" class="btn btn-gold btn-sm">Apply Now</a>
        </div>
      </div>
    </div>
    <hr class="menu-sep" />

    <nav class="nav-bar" aria-label="Main Navigation">
      <div class="container nav-bar-inner">
        <button id="mobile-nav-toggle" class="mobile-toggle" aria-label="Toggle menu">☰ Menu</button>
        <ul id="main-nav-list" class="nav-list">
          <li class="nav-item ${currentPath === "#/" ? "active" : ""}">
            <a href="#/" class="nav-link">Home</a>
          </li>
          <li class="nav-item ${isActive("#/about") || isActive("#/administration") || isActive("#/aiu") || isActive("#/accreditation") ? "active" : ""}">
            <a href="#/about" class="nav-link">About Us ${ICONS.chevronDown}</a>
            <ul class="dropdown-menu">
              <li><a href="#/about">About Bhagwant University</a></li>
              <li><a href="#/administration">Administration &amp; Leadership</a></li>
              <li><a href="#/aiu">AIU &amp; Statutory Bodies</a></li>
              <li><a href="#/accreditation">Accreditation &amp; Approvals</a></li>
            </ul>
          </li>
          <li class="nav-item ${isActive("#/academics") ? "active" : ""}">
            <a href="#/academics" class="nav-link">Academics ${ICONS.chevronDown}</a>
            <ul class="dropdown-menu">
              <li><a href="#/academics">All Courses &amp; Programs</a></li>
              <li><a href="#/academics/ug">Undergraduate (UG)</a></li>
              <li><a href="#/academics/pg">Postgraduate (PG)</a></li>
              <li><a href="#/academics/phd">Doctoral Programs (Ph.D)</a></li>
              <li><a href="#/academics/diploma">Diploma &amp; Certificate</a></li>
            </ul>
          </li>
          <li class="nav-item ${isActive("#/admission") ? "active" : ""}">
            <a href="#/admission" class="nav-link">Admission ${ICONS.chevronDown}</a>
            <ul class="dropdown-menu">
              <li><a href="#/admission">Online Admission Form 2026</a></li>
              <li><a href="#/admission/scholarships">Fee Structure &amp; Scholarships</a></li>
              <li><a href="#/academics">Eligibility Criteria</a></li>
            </ul>
          </li>
          <li class="nav-item ${isActive("#/students") || isActive("#/login") ? "active" : ""}">
            <a href="#/students/results" class="nav-link">Students ${ICONS.chevronDown}</a>
            <ul class="dropdown-menu">
              <li><a href="#/students/results">Examination Results</a></li>
              <li><a href="#/login">Student / Admin Portal</a></li>
              <li><a href="#/students/notices">Notices &amp; Circulars</a></li>
              <li><a href="#/students/facilities">Library &amp; Campus Facilities</a></li>
            </ul>
          </li>
          <li class="nav-item ${isActive("#/research") || isActive("#/conferences") ? "active" : ""}">
            <a href="#/research" class="nav-link">Research ${ICONS.chevronDown}</a>
            <ul class="dropdown-menu">
              <li><a href="#/research">Research &amp; Publications</a></li>
              <li><a href="#/conferences">International Conferences</a></li>
            </ul>
          </li>
          <li class="nav-item ${isActive("#/gallery") ? "active" : ""}">
            <a href="#/gallery" class="nav-link">Media Gallery</a>
          </li>
          <li class="nav-item ${isActive("#/contact") ? "active" : ""}">
            <a href="#/contact" class="nav-link">Contact Us</a>
          </li>
        </ul>
        <div class="nav-actions">
          <a href="#/students/results" class="btn btn-outline-navy btn-sm">Results</a>
        </div>
      </div>
    </nav>

    <div class="ticker-bar">
      <div class="container ticker-inner">
        <span class="ticker-badge">Latest Notice</span>
        <div class="ticker-track">
          <a href="#/students/notices" class="ticker-item">${esc(latestNotice.title)} &rarr;</a>
        </div>
      </div>
    </div>
  `;
}

export function renderFooter() {
  return `
    <div class="site-footer">
      <div class="container footer-main">
        <div class="footer-col">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
            ${emblemSvg(46)}
            <div>
              <strong style="color:#fff;font-size:16px;display:block;">BHAGWANT UNIVERSITY</strong>
              <span style="color:#fdc800;font-size:12px;">Ajmer, Rajasthan (INDIA)</span>
            </div>
          </div>
          <p style="margin:0 0 16px;line-height:1.6;">${esc(UNIVERSITY.overview)}</p>
          <div class="social-row">
            <a href="#/contact" class="social-icon" title="Facebook">f</a>
            <a href="#/contact" class="social-icon" title="Twitter">𝕏</a>
            <a href="#/contact" class="social-icon" title="LinkedIn">in</a>
            <a href="#/gallery" class="social-icon" title="YouTube">▶</a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Featured Links</h4>
          <ul class="footer-links">
            <li><a href="#/admission">&rsaquo; ADMISSION 2026</a></li>
            <li><button type="button" data-doc="ugc">&rsaquo; UGC INFORMATION</button></li>
            <li><button type="button" data-doc="vaidhanik">&rsaquo; VAIDHANIK CHETAWANI</button></li>
            <li><button type="button" data-doc="cuet">&rsaquo; CUET (PG) NOTICE</button></li>
            <li><button type="button" data-doc="antiragging">&rsaquo; ANTI RAGGING</button></li>
            <li><button type="button" data-doc="conference">&rsaquo; INTERNATIONAL CONFERENCE</button></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Information</h4>
          <p style="margin:0 0 10px;"><strong>Campus Address:</strong><br/>${esc(UNIVERSITY.address)}</p>
          <p style="margin:0 0 10px;"><strong>Email:</strong><br/><a href="mailto:${esc(UNIVERSITY.email)}" style="color:#fdc800;">${esc(UNIVERSITY.email)}</a></p>
          <p style="margin:0 0 10px;"><strong>Helpline:</strong><br/>${esc(UNIVERSITY.phone)} / ${esc(UNIVERSITY.helpline)}</p>
          <p style="margin:0;"><strong>Office Hours:</strong><br/>Mon – Sat: 9:00 AM – 5:00 PM IST</p>
        </div>

        <div class="footer-col">
          <h4>Campus Location</h4>
          <div class="footer-map-card">
            <svg viewBox="0 0 300 150" width="100%" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bhagwant University Ajmer Campus Location Map">
              <rect width="300" height="150" fill="#0d2f5a"/>
              <path d="M0 110 Q90 85 170 95 T300 60" stroke="#fdc800" stroke-width="3" fill="none" stroke-dasharray="5 3"/>
              <path d="M40 0 L130 150" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
              <path d="M210 0 L250 150" stroke="rgba(255,255,255,0.16)" stroke-width="1.5"/>
              <circle cx="155" cy="88" r="14" fill="rgba(253,200,0,0.22)"/>
              <circle cx="155" cy="88" r="6" fill="#fdc800"/>
              <rect x="82" y="34" width="146" height="36" rx="3" fill="#001630" stroke="#fdc800" stroke-width="1"/>
              <text x="155" y="50" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700" font-family="Roboto,sans-serif">Bhagwant University</text>
              <text x="155" y="62" text-anchor="middle" fill="#fdc800" font-size="8.5" font-family="Roboto,sans-serif">Sikar Road, Ajmer (305004)</text>
            </svg>
            <div style="padding:10px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
              <span>26.5124° N, 74.6611° E</span>
              <a href="#/contact" style="color:#fdc800;font-weight:700;">Directions &rarr;</a>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <span>${esc(UNIVERSITY.copyright)}</span>
          <div class="payment-badges">
            <span class="pay-pill">VISA</span>
            <span class="pay-pill">DISCOVER</span>
            <span class="pay-pill">PAYPAL</span>
            <span class="pay-pill">MAESTRO</span>
            <span class="pay-pill">UPI / RUPAY</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function openModal(title, htmlContent) {
  const backdrop = document.getElementById("modal-backdrop");
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = htmlContent;
  backdrop.classList.remove("hidden");
}

export function closeModal() {
  document.getElementById("modal-backdrop").classList.add("hidden");
}

export function openStatutoryDoc(docKey) {
  const doc = STATUTORY_DOCS[docKey];
  if (!doc) return;
  openModal(
    doc.title,
    `
      <p style="font-size:12px;font-weight:700;color:#a81c24;text-transform:uppercase;margin-top:0;">Document Ref: ${esc(doc.code)}</p>
      <p style="line-height:1.7;color:#1f2937;">${esc(doc.content)}</p>
      <div style="margin-top:20px;padding:14px;background:#f6f8fb;border-left:4px solid #fdc800;">
        <strong>Official Registrar Office:</strong><br/>
        ${esc(UNIVERSITY.address)} • ${esc(UNIVERSITY.email)}
      </div>
      <div style="margin-top:20px;display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="btn btn-outline-navy btn-sm" onclick="window.print()">Print Notice</button>
        <a href="#/admission" class="btn btn-gold btn-sm" id="modal-apply-link">Proceed to Admission</a>
      </div>
    `
  );
  document.getElementById("modal-apply-link")?.addEventListener("click", closeModal);
}

export function showToast(message) {
  const container = document.getElementById("toast-container");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}
