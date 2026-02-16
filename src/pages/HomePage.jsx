function HomePage({ projects }) {
  return (
    <div className="app app-enter">
      {/* Animated background */}
      <div className="bg-animated">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
        <div className="bg-orb bg-orb-4" />
        <div className="bg-grid" />
      </div>

      <header className="header reveal reveal-1">
        <div className="header-content">
          <p className="logo-label">makuguren</p>
          <h1 className="header-title">Access Sites</h1>
          <p className="subtitle">Quick links to all my projects — organized in one place</p>
          <div className="header-stats">
            <div className="stat">
              <span className="stat-value">{projects.length}</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-value">{new Set(projects.map(p => p.tag)).size}</span>
              <span className="stat-label">Categories</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main">
        <section className="projects-section">
          <h2 className="section-title reveal reveal-2">My Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card reveal"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="card-header">
                  <span className="card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="card-tag">{project.tag}</span>
                </div>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-description">{project.description}</p>
                <div className="card-footer">
                  <span className="card-link-text">
                    Visit Project
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default HomePage
