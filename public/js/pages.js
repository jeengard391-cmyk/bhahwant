import {
  UNIVERSITY,
  HERO_SLIDES,
  FEATURE_CARDS,
  COURSE_CATEGORIES,
  PROGRAMS,
  REVIEWS,
  STATS,
  LEADERSHIP,
} from "./data.js";
import { esc, ICONS } from "./components.js";

function pageBanner(title, subtitle, crumb) {
  return `
    <section class="page-banner">
      <div class="container">
        <div class="breadcrumb"><a href="#/">Home</a> <span>/</span> <span>${esc(crumb)}</span></div>
        <h1 style="margin-top:8px;">${esc(title)}</h1>
        <p style="margin:0;color:#dbe4f0;max-width:720px;">${esc(subtitle)}</p>
      </div>
    </section>
  `;
}

export function renderHomePage() {
  const iconMap = {
    scholarship: ICONS.gradCap,
    lecturers: ICONS.users,
    library: ICONS.book,
  };

  return `
    <!-- Hero 3-Slide Carousel -->
    <section class="hero-section" aria-label="University Highlights">
      ${HERO_SLIDES.map(
        (slide, idx) => `
        <div class="hero-slide ${idx === 0 ? "active" : ""}" data-slide="${idx}" style="background-image:url('${esc(slide.image)}')">
          <div class="container">
            <div class="hero-content">
              <span class="hero-eyebrow">${esc(slide.eyebrow)}</span>
              <h1>${esc(slide.title)}</h1>
              <p>${esc(slide.subtitle)}</p>
              <div class="hero-actions">
                <a href="${esc(slide.ctaRoute)}" class="btn btn-gold">${esc(slide.ctaText)}</a>
                <a href="${esc(slide.secondaryRoute)}" class="btn btn-outline-navy" style="color:#fff;border-color:rgba(255,255,255,0.65);">${esc(slide.secondaryText)}</a>
              </div>
            </div>
          </div>
        </div>`
      ).join("")}
      <button type="button" class="hero-arrow prev" id="hero-prev" aria-label="Previous slide">&lsaquo;</button>
      <button type="button" class="hero-arrow next" id="hero-next" aria-label="Next slide">&rsaquo;</button>
      <div class="hero-dots" id="hero-dots">
        ${HERO_SLIDES.map(
          (_, idx) => `<button type="button" class="hero-dot ${idx === 0 ? "active" : ""}" data-dot="${idx}" aria-label="Go to slide ${idx + 1}"></button>`
        ).join("")}
      </div>
    </section>

    <!-- 3 Overlapping Feature Cards -->
    <section class="feature-cards-wrap">
      <div class="container">
        <div class="feature-cards-grid">
          ${FEATURE_CARDS.map(
            (card) => `
            <a href="${esc(card.route)}" class="feature-card">
              <div class="feature-icon">${iconMap[card.id] || ICONS.gradCap}</div>
              <div>
                <h3>${esc(card.title)}</h3>
                <p>${esc(card.description)}</p>
              </div>
            </a>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Why Choose Bhagwant University -->
    <section class="section">
      <div class="container why-grid">
        <div>
          <span style="color:var(--crimson);font-weight:700;font-size:12.5px;text-transform:uppercase;letter-spacing:1.2px;">About Our Institution</span>
          <h2 style="font-size:32px;margin-top:6px;">Why Choose Bhagwant University Ajmer</h2>
          <p>
            Established by an Act of the Rajasthan State Legislature and recognized under Section 2(f) of the UGC Act 1956,
            Bhagwant University Ajmer combines rigorous academics, modern laboratory infrastructure, and global industry exposure.
          </p>
          <ul class="why-list">
            <li><span class="why-check">✓</span> UGC Approved &amp; Recognized Statutory Degrees</li>
            <li><span class="why-check">✓</span> Wide Range of UG, PG, Diploma &amp; Doctoral Courses</li>
            <li><span class="why-check">✓</span> Experienced Ph.D Faculty &amp; Industry Mentors</li>
            <li><span class="why-check">✓</span> Dedicated Training, Industry Exposure &amp; Placement Support</li>
            <li><span class="why-check">✓</span> Modern Green Campus, Hostels &amp; Digital Library Facilities</li>
          </ul>
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a href="#/admission" class="btn btn-gold">Apply for Admission</a>
            <a href="#/about" class="btn btn-outline-navy">Read University Profile</a>
          </div>
        </div>
        <div class="why-image-box">
          <img src="/assets/images/hero-campus.jpg" alt="Bhagwant University Ajmer Main Academic Campus" />
          <div class="why-badge-overlay">
            <strong>Estd. 2008</strong>
            <span>Sikar Road, Ajmer • ISO-9001 Certified</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Courses Offered 6-Card Grid -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">Academic Programs</span>
          <h2>Courses Offered at Bhagwant University Ajmer</h2>
          <p>Explore career-oriented programs across Engineering, Management, Pharmacy, Law, Agriculture, Applied Sciences, and Doctoral Research.</p>
          <div class="accent-line"></div>
        </div>
        <div class="course-cat-grid">
          ${COURSE_CATEGORIES.map(
            (cat) => `
            <a href="#/academics/${esc(cat.slug)}" class="course-cat-card">
              <div class="course-cat-thumb">
                <img src="${esc(cat.image)}" alt="${esc(cat.title)}" />
                <span class="course-cat-tag">${esc(cat.tag)}</span>
              </div>
              <div class="course-cat-body">
                <h3>${esc(cat.title)}</h3>
                <p>${esc(cat.description)}</p>
                <div class="course-cat-foot">
                  <span>${esc(cat.count)}</span>
                  <span>Explore &rarr;</span>
                </div>
              </div>
            </a>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Watch Campus Tour Banner -->
    <section class="tour-banner" style="background-image:url('/assets/images/campus-library.jpg')">
      <div class="tour-banner-content">
        <span class="hero-eyebrow">Virtual Campus Experience</span>
        <h2>Explore Campus Life at Bhagwant University Ajmer</h2>
        <p style="color:#e2e8f0;">Take a guided interactive tour of our smart lecture halls, central library, engineering workshops, hostels, and green lawns.</p>
        <button type="button" id="open-campus-tour" class="tour-play-btn" aria-label="Watch Campus Tour">
          ${ICONS.play}
        </button>
        <div style="font-weight:700;letter-spacing:0.8px;text-transform:uppercase;font-size:13px;color:var(--gold);">Watch Campus Tour</div>
      </div>
    </section>

    <!-- Student Reviews -->
    <section class="section">
      <div class="container">
        <div class="section-heading">
          <span class="eyebrow">Student Voices</span>
          <h2>Bhagwant University Ajmer Student Reviews</h2>
          <p>Hear directly from our scholars and alumni building successful careers across technology, science, and management.</p>
          <div class="accent-line"></div>
        </div>
        <div class="reviews-grid">
          ${REVIEWS.map(
            (rev) => `
            <article class="review-card">
              <div class="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
              <p class="review-quote">“${esc(rev.quote)}”</p>
              <div class="review-author">
                <div class="review-avatar">${esc(rev.initials)}</div>
                <div>
                  <h4>${esc(rev.name)}</h4>
                  <span>${esc(rev.program)}</span>
                </div>
              </div>
            </article>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Animated Stats Strip -->
    <section class="stats-strip" id="stats-strip">
      <div class="container">
        <div class="stats-grid">
          ${STATS.map(
            (st) => `
            <div class="stat-item">
              <div class="stat-number" data-target="${st.value}" data-suffix="${esc(st.suffix)}">0${esc(st.suffix)}</div>
              <div class="stat-label">${esc(st.label)}</div>
            </div>`
          ).join("")}
        </div>
      </div>
    </section>

    <!-- Bottom Join Banner -->
    <section class="join-banner">
      <div class="container join-banner-inner">
        <div>
          <span style="color:var(--crimson);font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Admissions Open 2026</span>
          <h2>Join 29,12,093+ Students &amp; Alumni Network.</h2>
          <p style="margin:0;max-width:600px;">Submit your online application today to unlock merit scholarships, campus counseling, and hostel seat reservation.</p>
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="#/admission" class="btn btn-gold">JOIN NOW</a>
          <a href="#/contact" class="btn btn-navy">Talk to Counselor</a>
        </div>
      </div>
    </section>
  `;
}

export function renderAboutPage(section = "about") {
  const titles = {
    about: ["About Bhagwant University Ajmer", "Statutory State Private University in Rajasthan • Estd. 2008", "About Us"],
    administration: ["Administration & Leadership", "Academic governance, statutory officers, and deans guiding university excellence.", "Administration"],
    aiu: ["AIU & Statutory Memberships", "National and international academic affiliations and statutory council recognitions.", "AIU & Memberships"],
    accreditation: ["Accreditation & Approvals", "UGC Section 2(f) empowerment, ISO-9001 quality standards, and professional council compliance.", "Accreditation"],
  };
  const [title, sub, crumb] = titles[section] || titles.about;

  return `
    ${pageBanner(title, sub, crumb)}
    <section class="section">
      <div class="container">
        <div class="filter-pills" style="margin-bottom:28px;">
          <a href="#/about" class="filter-pill ${section === "about" ? "active" : ""}">University Profile</a>
          <a href="#/administration" class="filter-pill ${section === "administration" ? "active" : ""}">Administration</a>
          <a href="#/aiu" class="filter-pill ${section === "aiu" ? "active" : ""}">AIU &amp; Statutory Bodies</a>
          <a href="#/accreditation" class="filter-pill ${section === "accreditation" ? "active" : ""}">Accreditation</a>
        </div>

        ${
          section === "administration"
            ? `
          <div class="course-cat-grid">
            ${LEADERSHIP.map(
              (leader) => `
              <div class="card-panel">
                <span class="program-badge">${esc(leader.dept)}</span>
                <h3>${esc(leader.name)}</h3>
                <p style="color:var(--crimson);font-weight:700;margin:0 0 10px;">${esc(leader.role)}</p>
                <p style="margin:0;">${esc(leader.bio)}</p>
              </div>`
            ).join("")}
          </div>`
            : `
          <div class="two-col-layout">
            <div class="card-panel">
              <h2>${esc(title)}</h2>
              <p>${esc(UNIVERSITY.overview)}</p>
              <p>Located on a sprawling green campus at Sikar Road, Ajmer, Bhagwant University fosters multidisciplinary scholarship across Engineering &amp; Technology, Management, Pharmacy, Law, Agriculture, Education, Basic Sciences, and Humanities.</p>
              <table class="data-table" style="margin-top:20px;">
                <thead><tr><th>Statutory Body / Standard</th><th>Status &amp; Reference</th></tr></thead>
                <tbody>
                  <tr><td>University Grants Commission (UGC)</td><td><span class="status-pill status-pass">Recognized u/s 2(f) &amp; 22</span></td></tr>
                  <tr><td>Govt. of Rajasthan Act</td><td><span class="status-pill status-pass">Act No. 18 of 2008</span></td></tr>
                  <tr><td>Pharmacy Council of India (PCI)</td><td><span class="status-pill status-pass">Approved Programs</span></td></tr>
                  <tr><td>Bar Council of India (BCI) / NCTE</td><td><span class="status-pill status-pass">Statutory Compliance</span></td></tr>
                  <tr><td>Quality Management System</td><td><span class="status-pill status-info">ISO-9001 Certified</span></td></tr>
                  <tr><td>Memberships</td><td>IAU, FICCI, AIMA, IAP, JEE Listed</td></tr>
                </tbody>
              </table>
            </div>
            <div class="card-panel" style="background:var(--bg-light);">
              <h3>Vision &amp; Mission</h3>
              <p><strong>Vision:</strong> To emerge as a globally respected center of higher learning, applied research, and ethical leadership in Rajasthan.</p>
              <p><strong>Mission:</strong></p>
              <ul class="why-list" style="margin-bottom:16px;">
                <li><span class="why-check">✓</span> Deliver outcome-based curricula aligned with industry 4.0.</li>
                <li><span class="why-check">✓</span> Promote affordable higher education with merit scholarships.</li>
                <li><span class="why-check">✓</span> Cultivate innovation, entrepreneurship, and community service.</li>
              </ul>
              <a href="#/admission" class="btn btn-gold btn-sm">Apply for 2026–27</a>
            </div>
          </div>`
        }
      </div>
    </section>
  `;
}

export function renderAcademicsPage(activeCat = "all") {
  const categories = [
    { id: "all", label: "All Programs" },
    { id: "ug", label: "UG Courses" },
    { id: "pg", label: "PG Courses" },
    { id: "phd", label: "Ph.D Doctoral" },
    { id: "diploma", label: "Diploma" },
    { id: "pg-diploma", label: "PG Diploma" },
    { id: "certificate", label: "Certificate" },
  ];

  return `
    ${pageBanner("Academics & Courses Offered", "Explore UGC-recognized UG, PG, Diploma, PG Diploma, Certificate, and Doctoral programs at Bhagwant University Ajmer.", "Academics")}
    <section class="section">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-pills" id="program-filter-pills">
            ${categories
              .map(
                (c) =>
                  `<button type="button" class="filter-pill ${activeCat === c.id ? "active" : ""}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`
              )
              .join("")}
          </div>
          <input type="search" id="program-search" class="search-input" placeholder="Search course, school, or code..." />
        </div>
        <div class="programs-grid" id="programs-grid">
          ${renderProgramCards(PROGRAMS, activeCat, "")}
        </div>
      </div>
    </section>
  `;
}

export function renderProgramCards(programs, category = "all", query = "") {
  const q = query.trim().toLowerCase();
  const filtered = programs.filter((p) => {
    const catOk = category === "all" || p.category === category;
    const textOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.school.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q);
    return catOk && textOk;
  });

  if (filtered.length === 0) {
    return `<div class="card-panel" style="grid-column:1/-1;text-align:center;"><h3>No matching programs found</h3><p>Try clearing your search filter or selecting "All Programs".</p></div>`;
  }

  return filtered
    .map(
      (p) => `
      <article class="program-card">
        <span class="program-badge">${esc(p.categoryLabel)} • ${esc(p.code)}</span>
        <h3 style="font-size:18px;">${esc(p.name)}</h3>
        <p style="font-size:13px;color:var(--text-light);margin:0;">${esc(p.school)}</p>
        <div class="program-meta">
          <div><strong>Duration</strong>${esc(p.duration)}</div>
          <div><strong>Annual Fee</strong>${esc(p.fee)}</div>
          <div style="grid-column:1/-1;"><strong>Eligibility</strong>${esc(p.eligibility)}</div>
        </div>
        <div style="margin-top:auto;display:flex;gap:10px;">
          <a href="#/admission?course=${encodeURIComponent(p.name)}&cat=${encodeURIComponent(p.categoryLabel)}" class="btn btn-gold btn-sm" style="flex:1;">Apply Now</a>
        </div>
      </article>`
    )
    .join("");
}

export function renderAdmissionPage(preCourse = "", preCat = "", subMode = "") {
  return `
    ${pageBanner("Admissions 2026–27", "Submit your online application form, explore merit scholarships up to 100%, or track an existing application reference.", "Admission")}
    <section class="section">
      <div class="container two-col-layout">
        <div class="card-panel">
          <h2 style="margin-top:0;">Online Admission Application Form</h2>
          <p style="margin-bottom:20px;">Fill out your academic details below. Submitted applications receive an instant Reference ID stored in our university portal.</p>
          <form id="admission-form" class="form-grid">
            <div class="form-group">
              <label for="adm-name">Full Name *</label>
              <input id="adm-name" name="full_name" required placeholder="e.g. Priya Kumari" />
            </div>
            <div class="form-group">
              <label for="adm-email">Email Address *</label>
              <input id="adm-email" name="email" type="email" required placeholder="student@example.com" />
            </div>
            <div class="form-group">
              <label for="adm-phone">Mobile Number *</label>
              <input id="adm-phone" name="phone" required placeholder="+91 98XXXXXXXX" />
            </div>
            <div class="form-group">
              <label for="adm-cat">Program Level *</label>
              <select id="adm-cat" name="program_category" required>
                ${["UG Courses", "PG Courses", "Doctoral (Ph.D)", "Diploma Courses", "PG Diploma", "Certificate"]
                  .map((c) => `<option value="${esc(c)}" ${preCat === c ? "selected" : ""}>${esc(c)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="form-group full">
              <label for="adm-course">Preferred Course *</label>
              <select id="adm-course" name="course_name" required>
                ${PROGRAMS.map(
                  (p) => `<option value="${esc(p.name)}" ${preCourse === p.name ? "selected" : ""}>${esc(p.name)} (${esc(p.fee)})</option>`
                ).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="adm-qual">Last Qualification &amp; % *</label>
              <input id="adm-qual" name="qualification" required placeholder="e.g. 12th CBSE - 84%" />
            </div>
            <div class="form-group">
              <label for="adm-state">State / City *</label>
              <input id="adm-state" name="state" required placeholder="e.g. Ajmer, Rajasthan" />
            </div>
            <div class="form-group full">
              <label for="adm-msg">Scholarship / Hostel Notes (Optional)</label>
              <textarea id="adm-msg" name="message" rows="3" placeholder="Mention CUET/JEE score or hostel requirement..."></textarea>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-gold">Submit Admission Application</button>
            </div>
          </form>
          <div id="admission-result" style="margin-top:18px;"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="card-panel" style="background:var(--navy);color:#fff;">
            <h3 style="color:var(--gold);">Merit Scholarship Slabs</h3>
            <p style="font-size:13.5px;color:#dbe4f0;">Available across UG &amp; PG programs based on qualifying exam / CUET / JEE scores:</p>
            <ul class="why-list" style="margin:12px 0 0;">
              <li style="color:#fff;"><span class="why-check">★</span> 90%+ Marks: Up to 100% Tuition Waiver</li>
              <li style="color:#fff;"><span class="why-check">★</span> 80%–89.9%: 50% Merit Scholarship</li>
              <li style="color:#fff;"><span class="why-check">★</span> 70%–79.9%: 25% Merit Scholarship</li>
              <li style="color:#fff;"><span class="why-check">★</span> Girl Child / Defense Ward: Additional 10%</li>
            </ul>
          </div>

          <div class="card-panel">
            <h3>Track Application Status</h3>
            <form id="track-app-form" style="display:flex;gap:8px;">
              <input id="track-ref-input" class="search-input" style="min-width:0;flex:1;" placeholder="Enter Ref ID (e.g. BU-2026-...)" />
              <button type="submit" class="btn btn-navy btn-sm">Track</button>
            </form>
            <div id="track-app-result" style="margin-top:12px;"></div>
          </div>
          ${subMode === "scholarships" ? `<div class="card-panel"><h4>CUET (PG) &amp; Direct Counseling</h4><p style="margin:0;font-size:13.5px;">Bring original marksheets, transfer certificate, and 4 passport photographs to the Sikar Road Admission Cell.</p></div>` : ""}
        </div>
      </div>
    </section>
  `;
}

export function renderResultsPage() {
  return `
    ${pageBanner("Student Examination Results", "Enter your University Roll Number and Date of Birth (DD/MM/YYYY) to view and print your provisional marksheet.", "Exam Results")}
    <section class="section">
      <div class="container">
        <div class="search-result-card">
          <div class="search-result-pill">SEARCH RESULT</div>
          <form id="result-lookup-form">
            <div class="search-result-field">
              <label for="result-roll-input" class="search-result-label">ROLL NUMBER</label>
              <input id="result-roll-input" class="search-result-input" placeholder="Enter your roll number" required />
            </div>
            <div class="search-result-field">
              <label for="result-dob-input" class="search-result-label">BIRTH DATE</label>
              <input id="result-dob-input" class="search-result-input" placeholder="DD/MM/YYYY" required />
            </div>
            <button type="submit" class="search-result-submit">Search</button>
          </form>
        </div>

        <div id="result-output" style="max-width:860px;margin:20px auto 0;"></div>
      </div>
    </section>
  `;
}

export function renderAdminRequiredPage(user = null) {
  return `
    ${pageBanner("Restricted — Exam Cell Admin Only", "Only an authorized University Examination Administrator can upload, update, or delete student marksheets.", "Admin Access Required")}
    <section class="section">
      <div class="container">
        <div class="card-panel" style="max-width:560px;margin:0 auto;text-align:center;">
          <span class="program-badge" style="background:#fee2e2;color:#991b1b;">Access Restricted</span>
          <h2 style="margin-top:6px;">Admin Login Required</h2>
          <p>${
            user
              ? `You are currently signed in as <strong>${esc(user.name)} (${esc(user.role)})</strong>. Students and general users can only view published marksheets.`
              : "Please sign in with an authorized Exam Cell Admin account to publish or manage student results."
          }</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
            <a href="#/login" class="btn btn-gold btn-sm">Go to Admin Login</a>
            <a href="#/students/results" class="btn btn-outline-navy btn-sm">Check Student Result</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderUploadResultPage(user = null) {
  return `
    ${pageBanner("Exam Cell — Admin Result Management", "Publish single student marksheets or bulk-import multiple student results via CSV directly into the portal database.", "Admin Panel")}
    <section class="section">
      <div class="container">
        <div class="card-panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:24px;padding:16px 22px;background:var(--bg-light);">
          <div>
            <strong>Signed in as ${esc(user?.name || "Admin")}</strong>
            <span style="color:var(--text-light);font-size:13px;"> • ID: ${esc(user?.id || "")}</span>
          </div>
          <div style="display:flex;gap:10px;">
            <a href="#/students/results" class="btn btn-outline-navy btn-sm">Open Result Search</a>
            <button type="button" id="logout-btn" class="btn btn-navy btn-sm">Sign Out</button>
          </div>
        </div>
      </div>
      <div class="container two-col-layout">
        <div class="card-panel">
          <h2 style="margin-top:0;">1. Upload Single Student Result</h2>
          <form id="upload-result-form" class="form-grid">
            <div class="form-group">
              <label for="res-roll">Roll Number *</label>
              <input id="res-roll" name="roll_number" required placeholder="e.g. BU2026001" />
            </div>
            <div class="form-group">
              <label for="res-enroll">Enrollment No *</label>
              <input id="res-enroll" name="enrollment_no" required placeholder="e.g. BU/AJM/2026/1001" />
            </div>
            <div class="form-group">
              <label for="res-name">Student Name *</label>
              <input id="res-name" name="student_name" required placeholder="e.g. Rahul Verma" />
            </div>
            <div class="form-group">
              <label for="res-father">Father's Name *</label>
              <input id="res-father" name="father_name" required placeholder="e.g. Suresh Verma" />
            </div>
            <div class="form-group">
              <label for="res-dob">Birth Date (DD/MM/YYYY) *</label>
              <input id="res-dob" name="birth_date" required placeholder="e.g. 15/08/2004" />
            </div>
            <div class="form-group">
              <label for="res-program">Program / Course *</label>
              <select id="res-program" name="program" required>
                ${PROGRAMS.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="res-sem">Semester / Year *</label>
              <input id="res-sem" name="semester" required value="Semester II" />
            </div>
            <div class="form-group">
              <label for="res-session">Exam Session *</label>
              <input id="res-session" name="session" required value="Nov 2026" />
            </div>
            <div class="form-group">
              <label for="res-sgpa">SGPA *</label>
              <input id="res-sgpa" name="sgpa" type="number" step="0.01" min="0" max="10" required placeholder="8.50" />
            </div>
            <div class="form-group">
              <label for="res-cgpa">CGPA *</label>
              <input id="res-cgpa" name="cgpa" type="number" step="0.01" min="0" max="10" required placeholder="8.40" />
            </div>
            <div class="form-group full">
              <label for="res-status">Result Status *</label>
              <select id="res-status" name="result_status" required>
                <option value="PASS">PASS</option>
                <option value="PROMOTED">PROMOTED</option>
                <option value="FAIL">FAIL</option>
              </select>
            </div>

            <div class="form-group full">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <label>Subject-wise Marks *</label>
                <button type="button" id="add-subject-row" class="filter-pill">+ Add Subject</button>
              </div>
              <div id="subjects-container" style="display:grid;gap:8px;margin-top:8px;"></div>
            </div>

            <div class="form-group full">
              <button type="submit" class="btn btn-gold">Publish Student Result</button>
            </div>
          </form>
          <div id="upload-result-feedback" style="margin-top:16px;"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="card-panel" style="background:var(--bg-light);">
            <h3 style="margin-top:0;">2. Bulk Upload via CSV (Excel)</h3>
            <p style="font-size:13.5px;">Upload multiple student results at once using a CSV file. Columns:<br/>
              <code>roll_number,enrollment_no,student_name,father_name,birth_date,program,semester,session,sgpa,cgpa,result_status,subject_code,subject_name,max,obt,grade</code>
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
              <button type="button" id="download-sample-csv" class="btn btn-outline-navy btn-sm">Download Sample CSV</button>
            </div>
            <input type="file" id="csv-result-file" accept=".csv" style="margin-bottom:12px;width:100%;" />
            <button type="button" id="upload-csv-btn" class="btn btn-navy btn-sm">Upload CSV Results</button>
            <div id="csv-upload-feedback" style="margin-top:12px;"></div>
          </div>

          <div class="card-panel">
            <h3 style="margin-top:0;">Published Results in Database</h3>
            <div id="published-results-list" style="overflow-x:auto;">Loading...</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderLoginPage(user = null) {
  if (user) {
    return `
      ${pageBanner(`Welcome, ${user.name}`, `${user.role} Portal Dashboard • ID: ${user.id}`, "Portal Dashboard")}
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
            <h2 style="margin:0;">Academic Overview — ${esc(user.semester)}</h2>
            <button type="button" id="logout-btn" class="btn btn-outline-navy btn-sm">Sign Out</button>
          </div>
          <div class="course-cat-grid" style="margin-bottom:28px;">
            <div class="card-panel"><small style="color:var(--text-light);">Program / Department</small><h3 style="margin-top:6px;">${esc(user.program)}</h3></div>
            <div class="card-panel"><small style="color:var(--text-light);">Attendance Record</small><h3 style="margin-top:6px;color:#166534;">${esc(user.attendance)}</h3></div>
            <div class="card-panel"><small style="color:var(--text-light);">Fee / Account Status</small><h3 style="margin-top:6px;">${esc(user.fee_status)}</h3></div>
          </div>
          <div class="two-col-layout">
            <div class="card-panel">
              <h3>Profile &amp; Campus Details</h3>
              <table class="data-table">
                <tbody>
                  <tr><td><strong>University ID</strong></td><td>${esc(user.id)}</td></tr>
                  <tr><td><strong>Role</strong></td><td>${esc(user.role)}</td></tr>
                  <tr><td><strong>Campus Residence</strong></td><td>${esc(user.hostel)}</td></tr>
                  <tr><td><strong>Academic Advisor</strong></td><td>${esc(user.mentor)}</td></tr>
                </tbody>
              </table>
            </div>
            <div class="card-panel">
              <h3>Quick Actions</h3>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${user.role === "Admin" ? `<a href="#/admin/upload-result" class="btn btn-gold btn-sm">Exam Cell: Upload / Manage Results</a>` : ""}
                <a href="#/students/results" class="btn ${user.role === "Admin" ? "btn-outline-navy" : "btn-gold"} btn-sm">Check Semester Results</a>
                <a href="#/students/notices" class="btn btn-navy btn-sm">View Official Circulars</a>
                <a href="#/academics" class="btn btn-outline-navy btn-sm">Course Curriculum</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    ${pageBanner("Exam Cell Admin Portal", "Restricted area. Sign in with your authorized Exam Cell Administrator credentials.", "Admin")}
    <section class="section">
      <div class="container">
        <div class="card-panel" style="max-width:460px;margin:0 auto;">
          <h2 style="margin-top:0;">Admin Sign In</h2>
          <p style="font-size:13.5px;color:var(--text-light);margin-bottom:18px;">Enter your Exam Cell Administrator ID and Password to upload or manage student results.</p>
          <form id="portal-login-form" class="form-grid">
            <div class="form-group full">
              <label for="login-user">Admin ID</label>
              <input id="login-user" name="username" required placeholder="Enter Admin ID" autocomplete="username" />
            </div>
            <div class="form-group full">
              <label for="login-pass">Password</label>
              <input id="login-pass" name="password" type="password" required placeholder="••••••••" />
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-gold">Login to Portal</button>
            </div>
          </form>
          <div id="login-error" style="margin-top:12px;"></div>
        </div>
      </div>
    </section>
  `;
}

export function renderNoticesPage(notices = []) {
  return `
    ${pageBanner("Notices, Circulars & Announcements", "Official circulars, examination schedules, and admission alerts from Bhagwant University Ajmer.", "Notices")}
    <section class="section">
      <div class="container">
        <div style="display:grid;gap:16px;">
          ${notices
            .map(
              (n) => `
            <article class="card-panel" style="border-left:4px solid ${n.is_new ? "var(--crimson)" : "var(--gold)"};">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="program-badge">${esc(n.category)} ${n.is_new ? "• NEW" : ""}</span>
                <small style="color:var(--text-light);">Published: ${esc(n.published_date)}</small>
              </div>
              <h3 style="margin-bottom:8px;">${esc(n.title)}</h3>
              <p style="margin:0;">${esc(n.summary)}</p>
            </article>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderFacilitiesPage() {
  return `
    ${pageBanner("Library & Campus Facilities", "Modern infrastructure supporting academic excellence, residential life, and holistic student growth.", "Facilities")}
    <section class="section">
      <div class="container course-cat-grid">
        <div class="course-cat-card">
          <div class="course-cat-thumb"><img src="/assets/images/campus-library.jpg" alt="Central Library" /></div>
          <div class="course-cat-body">
            <h3>Central Digital Library</h3>
            <p>Over 75,000 books, IEEE/DELNET digital journal subscriptions, and quiet reading halls open extended hours.</p>
          </div>
        </div>
        <div class="course-cat-card">
          <div class="course-cat-thumb"><img src="/assets/images/campus-lab.jpg" alt="Engineering & Research Labs" /></div>
          <div class="course-cat-body">
            <h3>Advanced Labs &amp; Workshops</h3>
            <p>Dedicated CAD/CAM, Robotics, Computer Science, Pharmacy formulation, and Soil Testing research laboratories.</p>
          </div>
        </div>
        <div class="course-cat-card">
          <div class="course-cat-thumb"><img src="/assets/images/hero-campus.jpg" alt="Hostels & Sports Campus" /></div>
          <div class="course-cat-body">
            <h3>Hostels, Sports &amp; Transport</h3>
            <p>Separate Wi-Fi-enabled hostels, hygienic dining halls, cricket/basketball grounds, and Ajmer city bus fleet.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderResearchPage(mode = "research") {
  return `
    ${pageBanner(
      mode === "conferences" ? "International Conferences" : "Research & Publications",
      "Advancing multidisciplinary innovation through doctoral fellowships, funded projects, and international symposia.",
      mode === "conferences" ? "Conferences" : "Research"
    )}
    <section class="section">
      <div class="container two-col-layout">
        <div class="card-panel">
          <h2>${mode === "conferences" ? "ICSI-2026 International Conference" : "Research & Doctoral Cell"}</h2>
          <p>Bhagwant University actively fosters scientific inquiry across Engineering, Pharmaceutical Sciences, Agriculture, Management, and Humanities. Scholars publish in Scopus, UGC-CARE, and Web of Science indexed journals.</p>
          <table class="data-table" style="margin-top:16px;">
            <thead><tr><th>Research Focus Area</th><th>Coordinator / Center</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Artificial Intelligence &amp; IoT Systems</td><td>School of Engineering</td><td><span class="status-pill status-pass">Active Lab</span></td></tr>
              <tr><td>Green &amp; Sustainable Agriculture</td><td>School of Agriculture</td><td><span class="status-pill status-pass">Field Trials</span></td></tr>
              <tr><td>Novel Drug Delivery &amp; Formulation</td><td>School of Pharmacy</td><td><span class="status-pill status-info">PCI Funded</span></td></tr>
              <tr><td>ICSI-2026 Call for Papers</td><td>Conference Secretariat</td><td><span class="status-pill status-pass">Open Now</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card-panel" style="background:var(--bg-light);">
          <h3>Ph.D &amp; Conference Desk</h3>
          <p>Interested in submitting a paper or applying for BU-PET Ph.D admission?</p>
          <a href="#/admission" class="btn btn-gold btn-sm">Apply for Ph.D 2026</a>
        </div>
      </div>
    </section>
  `;
}

export function renderGalleryPage() {
  const photos = [
    { title: "Main Academic Block & Sandstone Courtyard", cat: "Campus", img: "/assets/images/hero-campus.jpg" },
    { title: "Central Digital Library & Reading Atrium", cat: "Library", img: "/assets/images/campus-library.jpg" },
    { title: "Engineering & Robotics Innovation Lab", cat: "Labs", img: "/assets/images/campus-lab.jpg" },
    { title: "Golden-Hour Campus Lawns, Sikar Road", cat: "Campus", img: "/assets/images/hero-campus.jpg" },
    { title: "Research & E-Journal Study Commons", cat: "Library", img: "/assets/images/campus-library.jpg" },
    { title: "Computer Science Project Collaboration", cat: "Labs", img: "/assets/images/campus-lab.jpg" },
  ];

  return `
    ${pageBanner("Media & Campus Gallery", "Explore campus architecture, modern laboratories, digital library spaces, and student life at Ajmer.", "Media Gallery")}
    <section class="section">
      <div class="container">
        <div class="gallery-grid">
          ${photos
            .map(
              (p) => `
            <div class="gallery-card" data-gallery-img="${esc(p.img)}" data-gallery-title="${esc(p.title)}">
              <img src="${esc(p.img)}" alt="${esc(p.title)}" />
              <div class="gallery-caption">
                <span class="program-badge">${esc(p.cat)}</span>
                <strong>${esc(p.title)}</strong>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

export function renderContactPage() {
  return `
    ${pageBanner("Contact Us", "Reach out to our Admission Cell, Examination Controller, or Administrative Office at Sikar Road, Ajmer.", "Contact Us")}
    <section class="section">
      <div class="container two-col-layout">
        <div class="card-panel">
          <h2 style="margin-top:0;">Send Us a Message</h2>
          <form id="contact-form" class="form-grid">
            <div class="form-group">
              <label for="cnt-name">Your Name *</label>
              <input id="cnt-name" name="name" required placeholder="Full Name" />
            </div>
            <div class="form-group">
              <label for="cnt-email">Email *</label>
              <input id="cnt-email" name="email" type="email" required placeholder="you@example.com" />
            </div>
            <div class="form-group">
              <label for="cnt-phone">Phone</label>
              <input id="cnt-phone" name="phone" placeholder="+91 ..." />
            </div>
            <div class="form-group">
              <label for="cnt-dept">Department *</label>
              <select id="cnt-dept" name="department" required>
                <option value="Admission Cell">Admission Cell</option>
                <option value="Examination & Results">Examination &amp; Results</option>
                <option value="Placement & Training">Placement &amp; Training</option>
                <option value="Registrar Office">Registrar Office</option>
              </select>
            </div>
            <div class="form-group full">
              <label for="cnt-sub">Subject *</label>
              <input id="cnt-sub" name="subject" required placeholder="How can we help?" />
            </div>
            <div class="form-group full">
              <label for="cnt-msg">Message *</label>
              <textarea id="cnt-msg" name="message" rows="4" required placeholder="Write your inquiry..."></textarea>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn btn-gold">Send Inquiry</button>
            </div>
          </form>
          <div id="contact-result" style="margin-top:16px;"></div>
        </div>

        <div class="card-panel" style="background:var(--bg-light);">
          <h3>Official Campus Address</h3>
          <p><strong>Bhagwant University, Ajmer</strong><br/>${esc(UNIVERSITY.address)}</p>
          <p><strong>Email:</strong> <a href="mailto:${esc(UNIVERSITY.email)}" style="color:var(--crimson);font-weight:700;">${esc(UNIVERSITY.email)}</a></p>
          <p><strong>Phone:</strong> ${esc(UNIVERSITY.phone)}<br/><strong>Admission Helpline:</strong> ${esc(UNIVERSITY.helpline)}</p>
          <hr style="border:0;border-top:1px solid var(--border-color);margin:18px 0;" />
          <h4>How to Reach Campus</h4>
          <p style="font-size:13.5px;margin-bottom:0;">Situated on Sikar Road (NH-89), approx. 12 km from Ajmer Junction Railway Station and 28 km from Kishangarh Airport, with regular university shuttle &amp; city transport connectivity.</p>
        </div>
      </div>
    </section>
  `;
}
