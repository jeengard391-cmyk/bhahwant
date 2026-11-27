export const UNIVERSITY = {
  name: "Bhagwant University",
  shortName: "BU Ajmer",
  tagline: "Ajmer, Rajasthan • Estd. 2008 • UGC Approved",
  address: "Sikar Road, Ajmer-305004, Rajasthan (INDIA)",
  email: "contact@bhagwant-university.com",
  phone: "+91-145-2789406",
  helpline: "+91-99281-44442",
  copyright: "© Copyright Bhagwant University 2026. All Rights Reserved.",
  overview:
    "Established by the Government of Rajasthan and recognized under Section 2(f) of the UGC Act 1956. Listed in JEE, member of IAU, FICCI, AIMA, IAP, and ISO-9001 certified for quality higher education and research.",
};

export const HERO_SLIDES = [
  {
    eyebrow: "Admissions Open 2026–27",
    title: "Bhagwant University Ajmer — Top Private University in Rajasthan",
    subtitle:
      "Empowering future leaders through multidisciplinary degree programs, research excellence, and industry-integrated learning on Sikar Road, Ajmer.",
    ctaText: "APPLY NOW",
    ctaRoute: "#/admission",
    secondaryText: "Explore Courses",
    secondaryRoute: "#/academics",
    image: "/assets/images/hero-campus.jpg",
  },
  {
    eyebrow: "UGC Approved | ISO-9001 Certified",
    title: "Leading Private University in Rajasthan",
    subtitle:
      "UGC Approved | NAAC Aligned Quality | Strong Placement Support | Merit Scholarships Up to 100%.",
    ctaText: "APPLY NOW",
    ctaRoute: "#/admission",
    secondaryText: "About University",
    secondaryRoute: "#/about",
    image: "/assets/images/campus-library.jpg",
  },
  {
    eyebrow: "Career-Focused Training & Labs",
    title: "Build Your Career with Bhagwant University",
    subtitle:
      "1000+ Students Placed | Industry Exposure | Modern Digital Classrooms & Career-Focused Training.",
    ctaText: "Explore Courses",
    ctaRoute: "#/academics",
    secondaryText: "Student Results",
    secondaryRoute: "#/students/results",
    image: "/assets/images/campus-lab.jpg",
  },
];

export const FEATURE_CARDS = [
  {
    id: "scholarship",
    title: "Scholarship Facility",
    description: "Merit-based scholarships up to 100% tuition waiver for deserving & economically weaker students.",
    route: "#/admission",
  },
  {
    id: "lecturers",
    title: "Skilled Lecturers",
    description: "Experienced Ph.D faculty, researchers, and industry experts mentoring every student.",
    route: "#/administration",
  },
  {
    id: "library",
    title: "Book Library & Store",
    description: "Modern central library with 75,000+ volumes, e-journals, and 24/7 digital repository access.",
    route: "#/students/facilities",
  },
];

export const COURSE_CATEGORIES = [
  {
    slug: "phd",
    title: "Doctoral Programs (Ph.D)",
    tag: "Research",
    description: "Full-time and part-time doctoral fellowships across Engineering, Management, Sciences & Humanities.",
    count: "8 Specializations",
    image: "/assets/images/campus-lab.jpg",
  },
  {
    slug: "pg-diploma",
    title: "Postgraduate Diploma (PG Diploma)",
    tag: "1 Year",
    description: "Focused career enhancement diplomas in Computer Applications, Yoga, and Management.",
    count: "4 Programs",
    image: "/assets/images/campus-library.jpg",
  },
  {
    slug: "ug",
    title: "Undergraduate Degree Programs (UG)",
    tag: "3–4 Years",
    description: "B.Tech, BBA, BCA, B.Sc, B.Pharm, LL.B, and Agriculture degrees built with modern curricula.",
    count: "14 Programs",
    image: "/assets/images/hero-campus.jpg",
  },
  {
    slug: "diploma",
    title: "Diploma Courses",
    tag: "Polytechnic",
    description: "Hands-on technical diplomas in Civil, Mechanical, Electrical, and Computer Science.",
    count: "6 Programs",
    image: "/assets/images/campus-lab.jpg",
  },
  {
    slug: "pg",
    title: "Postgraduate Degree Programs (PG)",
    tag: "2 Years",
    description: "M.Tech, MBA, MCA, M.Sc, M.Pharm, and LL.M programs designed for leadership and research.",
    count: "10 Programs",
    image: "/assets/images/campus-library.jpg",
  },
  {
    slug: "certificate",
    title: "Certificate Courses",
    tag: "Skill Up",
    description: "Short-term industry skill certifications in AI Tools, Digital Marketing, and Clinical Research.",
    count: "5 Programs",
    image: "/assets/images/hero-campus.jpg",
  },
];

export const PROGRAMS = [
  { code: "BTECH-CSE", name: "B.Tech Computer Science & Engineering", category: "ug", categoryLabel: "UG Courses", duration: "4 Years", fee: "₹78,000 / yr", eligibility: "10+2 PCM with 45% min", school: "School of Engineering" },
  { code: "BTECH-CE", name: "B.Tech Civil Engineering", category: "ug", categoryLabel: "UG Courses", duration: "4 Years", fee: "₹72,000 / yr", eligibility: "10+2 PCM with 45% min", school: "School of Engineering" },
  { code: "BBA-GEN", name: "Bachelor of Business Administration (BBA)", category: "ug", categoryLabel: "UG Courses", duration: "3 Years", fee: "₹45,000 / yr", eligibility: "10+2 Any Stream", school: "School of Management" },
  { code: "BCA-AI", name: "Bachelor of Computer Applications (BCA)", category: "ug", categoryLabel: "UG Courses", duration: "3 Years", fee: "₹48,000 / yr", eligibility: "10+2 with Maths/CS", school: "School of IT" },
  { code: "BPHARM", name: "Bachelor of Pharmacy (B.Pharm)", category: "ug", categoryLabel: "UG Courses", duration: "4 Years", fee: "₹95,000 / yr", eligibility: "10+2 PCB/PCM (PCI Approved)", school: "School of Pharmacy" },
  { code: "BSC-AG", name: "B.Sc (Hons.) Agriculture", category: "ug", categoryLabel: "UG Courses", duration: "4 Years", fee: "₹64,000 / yr", eligibility: "10+2 Science / Agriculture", school: "School of Agriculture" },
  { code: "MBA-DUAL", name: "Master of Business Administration (MBA)", category: "pg", categoryLabel: "PG Courses", duration: "2 Years", fee: "₹85,000 / yr", eligibility: "Graduation 50% / CUET-PG", school: "School of Management" },
  { code: "MCA-STD", name: "Master of Computer Applications (MCA)", category: "pg", categoryLabel: "PG Courses", duration: "2 Years", fee: "₹68,000 / yr", eligibility: "BCA / B.Sc CS / Graduation", school: "School of IT" },
  { code: "MTECH-CS", name: "M.Tech Computer Science & Engineering", category: "pg", categoryLabel: "PG Courses", duration: "2 Years", fee: "₹74,000 / yr", eligibility: "B.Tech / B.E. 55%", school: "School of Engineering" },
  { code: "MSC-CHEM", name: "M.Sc Chemistry / Physics / Mathematics", category: "pg", categoryLabel: "PG Courses", duration: "2 Years", fee: "₹42,000 / yr", eligibility: "B.Sc Relevant Discipline", school: "School of Basic Sciences" },
  { code: "PHD-ENG", name: "Ph.D in Engineering & Technology", category: "phd", categoryLabel: "Doctoral (Ph.D)", duration: "3–5 Years", fee: "₹90,000 / yr", eligibility: "Master's 55% + BU-PET / NET", school: "Doctoral Research Cell" },
  { code: "PHD-MGT", name: "Ph.D in Management & Commerce", category: "phd", categoryLabel: "Doctoral (Ph.D)", duration: "3–5 Years", fee: "₹85,000 / yr", eligibility: "Master's 55% + BU-PET / NET", school: "Doctoral Research Cell" },
  { code: "DIP-ME", name: "Diploma in Mechanical Engineering", category: "diploma", categoryLabel: "Diploma Courses", duration: "3 Years", fee: "₹40,000 / yr", eligibility: "10th Pass (35% min)", school: "Polytechnic Wing" },
  { code: "DIP-EE", name: "Diploma in Electrical Engineering", category: "diploma", categoryLabel: "Diploma Courses", duration: "3 Years", fee: "₹40,000 / yr", eligibility: "10th Pass (35% min)", school: "Polytechnic Wing" },
  { code: "PGDCA", name: "Post Graduate Diploma in Computer Applications", category: "pg-diploma", categoryLabel: "PG Diploma", duration: "1 Year", fee: "₹32,000 / yr", eligibility: "Graduation Any Stream", school: "School of IT" },
  { code: "PGDY", name: "PG Diploma in Yoga & Naturopathy", category: "pg-diploma", categoryLabel: "PG Diploma", duration: "1 Year", fee: "₹28,000 / yr", eligibility: "Graduation Any Stream", school: "School of Humanities" },
  { code: "CERT-AI", name: "Certificate in Applied AI & Data Analytics", category: "certificate", categoryLabel: "Certificate", duration: "6 Months", fee: "₹18,000", eligibility: "10+2 / Undergraduate", school: "Center for Skill Dev." },
  { code: "CERT-DM", name: "Certificate in Digital Marketing & E-Commerce", category: "certificate", categoryLabel: "Certificate", duration: "6 Months", fee: "₹15,000", eligibility: "10+2 Pass", school: "Center for Skill Dev." },
];

export const REVIEWS = [
  {
    name: "Anjali Sharma",
    program: "M.Sc Chemistry",
    initials: "AS",
    quote:
      "The laboratories and research mentorship at Bhagwant University gave me the confidence to publish my first paper and secure an analytical chemist role right after graduation.",
  },
  {
    name: "Rohit Meena",
    program: "Diploma Engineering",
    initials: "RM",
    quote:
      "Practical workshop sessions and supportive faculty helped me build strong hands-on mechanical skills. Our campus placement drive brought top regional manufacturing recruiters.",
  },
  {
    name: "Neha Gupta",
    program: "BBA Management",
    initials: "NG",
    quote:
      "From case-study competitions to corporate guest lectures and merit scholarships, Bhagwant University Ajmer gave me a transformative three-year campus experience.",
  },
];

export const STATS = [
  { value: 250, suffix: "+", label: "International Students" },
  { value: 150, suffix: "+", label: "Experienced Faculty Members" },
  { value: 3000, suffix: "+", label: "Students Enrolled" },
  { value: 25, suffix: "+", label: "Courses Offered" },
];

export const STATUTORY_DOCS = {
  ugc: {
    title: "UGC Recognition & Section 2(f) Information",
    code: "UGC / Act 2008 / Sec 2(f)",
    content:
      "Bhagwant University, Ajmer is established by an Act of the State Legislature of Rajasthan (Act No. 18 of 2008) and is empowered to award degrees as specified by the University Grants Commission (UGC) under Section 22 of the UGC Act, 1956. Statutory councils including PCI, BCI, NCTE, and AICTE norms are followed for respective professional programs.",
  },
  vaidhanik: {
    title: "Vaidhanik Chetawani (Statutory Notice)",
    code: "BU/REG/2026/VC-01",
    content:
      "Prospective students and parents are advised to verify admission letters, fee receipts, and examination results exclusively through the official Bhagwant University Ajmer admission office (Sikar Road Campus) or the official online portal. Do not pay cash to unauthorized agents.",
  },
  cuet: {
    title: "CUET (PG) & National Entrance Counseling 2026",
    code: "BU/ADM/CUET-2026",
    content:
      "Candidates with valid CUET (UG/PG), JEE Main, GATE, CAT, or GPAT scores are eligible for direct counseling and priority merit scholarships up to 100% on tuition fees across applicable programs.",
  },
  antiragging: {
    title: "Zero-Tolerance Anti-Ragging Policy",
    code: "UGC-REG-2009 / BU-AR-2026",
    content:
      "Bhagwant University maintains a strict zero-tolerance policy against ragging in accordance with UGC Regulations. Every admitted student and parent submits a mandatory anti-ragging undertaking. 24x7 Anti-Ragging Helpline: +91-145-2789406.",
  },
  conference: {
    title: "International Conference on Sustainable Innovation (ICSI-2026)",
    code: "BU/RES/ICSI-2026",
    content:
      "Organized jointly by the School of Engineering & School of Management, ICSI-2026 invites original research manuscripts on Green Energy, AI Systems, Smart Agriculture, and Sustainable Business Models. Proceedings published with ISBN/DOI indexing.",
  },
};

export const LEADERSHIP = [
  { name: "Dr. Anil Singh", role: "Hon'ble Chancellor", dept: "Board of Management", bio: "Visionary educationist dedicated to expanding accessible higher education and technical research across Rajasthan." },
  { name: "Prof. (Dr.) V. K. Sharma", role: "Vice Chancellor", dept: "Academic & Research Leadership", bio: "Over 28 years of academic administration and funded research leadership in engineering and interdisciplinary sciences." },
  { name: "Dr. Meenakshi Rathore", role: "Registrar", dept: "University Administration", bio: "Oversees statutory compliance, UGC/AICTE regulatory reporting, examinations, and student records." },
  { name: "Prof. R. K. Joshi", role: "Dean, Academics & Placement", dept: "Academic Affairs", bio: "Spearheads curriculum modernization, industry MoUs, and campus placement training programs." },
];
