// ============================================================
//  HOME PAGE
//  Sections: Hero (Profile), About Me, Research, Details, Skills
// ============================================================

import profilePhoto from '/Users/laasyareddydendi/portfolio/src/photo.jpg';

const PERSONAL = {
  name:         'Laasya Reddy Dendi',
  role:         'Computer Science Student',
  phone:        '+91 80084 96388',
  personalEmail:'reddy.laasya@gmail.com',
  collegeEmail: 'se23ucse102@mahindrauniversity.edu.in ',
  college:      'Mahindra University',
  batch:        '2023 – 2027',
  location:     'Hyderabad, Telangana',
  skills: [
  'Python', 'SQL', 'Machine Learning', 'Data Analysis',
  'Time Series Forecasting', 'Feature Engineering',
  'K-Means', 'DBSCAN', 'Logistic Regression', 'Random Forest', 'XGBoost',
  'NLP & Speech Processing',
  'Git & GitHub', 'Jupyter Notebook', 'VS Code', 'Looker Studio',
  'OOP', 'DBMS'
],
  about: "A passionate Computer Science undergraduate with a strong interest in AI and Machine Learning. I enjoy building intelligent systems and working with real-world data to solve meaningful problems — turning ideas into impactful solutions, one model at a time.",
  research: [
  {
    title: 'Machine Learning & Predictive Modeling',
    desc: 'Exploring supervised and unsupervised learning techniques, feature engineering, and model evaluation to build accurate and scalable predictive systems.',
  },
  {
    title: 'AI Systems & Speech Processing',
    desc: 'Interested in developing intelligent systems using NLP and speech technologies, including real-time transcription, translation, and text-to-speech pipelines.',
  },
  {
    title: 'Data Science & Real-World Applications',
    desc: 'Focused on applying data analysis, clustering, and time-series forecasting techniques to solve practical problems in domains like finance and user-centric systems.',
  },
],
};

// ── GitHub SVG icon ────────────────────────────────────────
function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

// ── Person placeholder icon ────────────────────────────────
function PersonIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="32" cy="22" r="10"/>
      <path d="M8 54c0-13.255 10.745-24 24-24s24 10.745 24 24"/>
    </svg>
  );
}

export default function Home() {
  return (
    <div className="page">

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">Available for Internships</p>
          <h1 className="hero-name">
            {PERSONAL.name.split(' ')[0]}
            <em>{PERSONAL.name.split(' ').slice(1).join(' ')}</em>
          </h1>
          <p className="hero-tagline">
            {PERSONAL.role} at {PERSONAL.college}.<br/>
            {PERSONAL.about}
          </p>
          <a
            className="hero-cta"
            href={`mailto:${PERSONAL.personalEmail}`}
          >
            Say Hello →
          </a>
        </div>

        <div className="profile-wrap">
          {/* ── Replace src with your actual photo path ── */}
          <div className="profile-img-container">
            <img src={profilePhoto} alt="Profile" className="profile-img" />
          </div>
          {/*
            To add your real photo:
            1. Put photo.jpg inside /public
            2. Replace the div above with:
            <div className="profile-img-container">
              <img src="/photo.jpg" alt="Profile" className="profile-img" />
            </div>
          */}
        </div>
      </section>

      <div className="divider" />

      {/* ── ABOUT ME ───────────────────────────────────────── */}
      <section className="section">
        <p className="section-label">01 — Who I Am</p>
        <h2 className="section-title">About Me</h2>
        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-icon">🎓</div>
            <h3 className="about-card-title">Education</h3>
            <p className="about-card-text">
              Pursuing B.Tech in Computer Science at <strong>{PERSONAL.college}</strong>.<br/>
              Batch {PERSONAL.batch} | Focused on AI, Machine Learning, and building intelligent real-world applications.
            </p>
          </div>
          <div className="about-card">
            <div className="about-card-icon">💡</div>
            <h3 className="about-card-title">Passion</h3>
            <p className="about-card-text">
              I thrive at the intersection of data and intelligence — building systems that are both accurate and impactful.
            </p>
          </div>
          <div className="about-card">
            <div className="about-card-icon">🌍</div>
            <h3 className="about-card-title">Location</h3>
            <p className="about-card-text">
              Based in {PERSONAL.location}.<br/>
              Open to remote collaborations and on-site internships.
            </p>
          </div>
          <div className="about-card">
            <div className="about-card-icon">🚀</div>
            <h3 className="about-card-title">Goals</h3>
            <p className="about-card-text">
              Looking to contribute to impactful open-source projects and build
              production-grade applications that solve real problems.
            </p>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── RESEARCH INTERESTS ─────────────────────────────── */}
      <section className="section">
        <p className="section-label">02 — Curiosity Drives Me</p>
        <h2 className="section-title">Research Interests</h2>
        <div className="research-list">
          {PERSONAL.research.map((r, i) => (
            <div className="research-item" key={i}>
              <span className="research-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="research-content">
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ── PERSONAL DETAILS ───────────────────────────────── */}
      <section className="section">
        <p className="section-label">03 — Get in Touch</p>
        <h2 className="section-title">Personal Details</h2>
        <div className="details-grid">
          <div className="detail-row">
            <span className="detail-key">Name</span>
            <span className="detail-val">{PERSONAL.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Phone</span>
            <span className="detail-val">{PERSONAL.phone}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Personal Email</span>
            <span className="detail-val">{PERSONAL.personalEmail}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">College Email</span>
            <span className="detail-val">{PERSONAL.collegeEmail}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">College</span>
            <span className="detail-val">{PERSONAL.college}</span>
          </div>
          <div className="detail-row">
            <span className="detail-key">Batch</span>
            <span className="detail-val">{PERSONAL.batch}</span>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── SKILLS ─────────────────────────────────────────── */}
      <section className="section">
        <p className="section-label">04 — Toolkit</p>
        <h2 className="section-title">Skills</h2>
        <div className="skills-wrap">
          {PERSONAL.skills.map((s) => (
            <span className="skill-tag" key={s}>{s}</span>
          ))}
        </div>
      </section>

    </div>
  );
}