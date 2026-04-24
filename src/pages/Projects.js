// ============================================================
//  PROJECTS PAGE
//  Add / edit your projects in the PROJECTS array below
// ============================================================

const GITHUB_BASE = 'https://github.com/reddylaasya';

const PROJECTS = [
  {
  id: 1,
  icon: '📊',
  title: 'Credit Default Risk Prediction',
  desc:
    'A hybrid machine learning system to predict credit default risk using advanced feature engineering, clustering, and model evaluation techniques.',
  tech: ['Python', 'LightGBM', 'Logistic Regression', 'Scikit-learn', 'Pandas'],
  features: [
    'Hybrid model combining LightGBM and Logistic Regression',
    'Implemented SMOTE for handling class imbalance',
    'Used clustering (K-Means, DBSCAN) for data segmentation',
    'Evaluated models using AUC-ROC, F1 Score, RMSE, and R²',
  ],
  github: `${GITHUB_BASE}/Credit-Default-Risk-Prediction-Project`,
  featured: true,
},
  {
  id: 2,
  icon: '🎙️',
  title: 'Elder-Friendly Video Dubbing System',
  desc:
    'An AI-based video dubbing system designed for accessibility, providing synchronized speech translation and natural audio output for elderly users.',
  tech: ['Python', 'Whisper', 'NLLB-200', 'MMS-TTS', 'Silero VAD'],
  features: [
    'Speech-to-text using Whisper for accurate transcription',
    'Multilingual translation using NLLB-200',
    'Natural speech synthesis with MMS-TTS',
    'Time-locked audio synchronization for seamless playback',
  ],
  github: `${GITHUB_BASE}/time-locked-video-dubbing`,
  featured: true,
},
  {
  id: 3,
  icon: '📈',
  title: 'Retail Sales Forecasting',
  desc:
    'A data-driven forecasting system built during internship to predict retail sales using regression and time-series analysis techniques.',
  tech: ['Python', 'Pandas', 'Scikit-learn', 'ARIMA', 'XGBoost', 'Looker Studio'],
  features: [
    'Performed EDA to identify trends and seasonality',
    'Built regression models (Linear, Random Forest, XGBoost)',
    'Applied ARIMA/SARIMA for time-series forecasting',
    'Visualized insights using interactive Looker Studio dashboards',
  ],
  github: `${GITHUB_BASE}/retail-sales-forecasting`,
  featured: false,
},
];

// ── GitHub icon ────────────────────────────────────────────
function GithubIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

export default function Projects() {
  return (
    <div className="page">

      {/* ── HEADER ─────────────────────────────────────────── */}
      <div className="projects-hero">
        <p className="section-label">What I've Built</p>
        <h1 className="section-title">Projects</h1>
        <p style={{ fontSize: '13px', color: 'var(--muted)', lineHeight: 1.8, maxWidth: 560 }}>
          A collection of personal and academic projects spanning web development,
          AI integrations, and cloud-native tools. Click <strong style={{ color: 'var(--text)' }}>View on GitHub</strong> to
          explore the source code.
        </p>
      </div>

      {/* ── GRID ───────────────────────────────────────────── */}
      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <div className="project-card" key={p.id}>

            <div className="project-card-header">
              <span className="project-number">{String(p.id).padStart(2, '0')}</span>
              {p.featured && <span className="featured-badge">★ Featured</span>}
              <span className="project-icon">{p.icon}</span>
              <h2 className="project-title">{p.title}</h2>
              <div className="project-tech">
                {p.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
            </div>

            <div className="project-card-body">
              <p className="project-desc">{p.desc}</p>
              <ul className="project-features">
                {p.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>

            <div className="project-card-footer">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
              >
                <GithubIcon /> View on GitHub
              </a>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}