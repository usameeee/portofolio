export default function Education({ t, onOpenDoc }) {
  const handleOpenDoc = (item) => {
    if (!item.docUrl) return;
    onOpenDoc({
      title: item.docTitle || item.degree,
      subtitle: `${item.institution} · ${item.period}`,
      url: item.docUrl,
      downloadName: item.docUrl.split('/').pop() || 'diploma.pdf',
    });
  };

  return (
    <section id="education" className="education-section">
      <div className="section-header fade-up">
        <span className="section-label">03. {t.education.title}</span>
        <h2 className="section-title">{t.education.subtitle}</h2>
      </div>

      <div className="education-grid">
        {t.education.items.map((item, index) => (
          <div key={item.id} className={`education-card fade-up delay-${(index % 3) + 1}`}>
            <div className="education-card-top">
              {item.badge && <span className="education-badge">{item.badge}</span>}
              <span className="education-period">{item.period}</span>
            </div>

            <h3 className="education-degree">{item.degree}</h3>
            <h4 className="education-institution">{item.institution}</h4>
            <div className="education-location">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{item.location}</span>
            </div>

            <p className="education-desc">{item.desc}</p>

            {item.docUrl && (
              <div className="education-card-actions">
                <button
                  type="button"
                  className="btn btn-outline education-btn"
                  onClick={() => handleOpenDoc(item)}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                  <span>{t.education.viewDoc}</span>
                  <span className="doc-btn-hint">↗</span>
                </button>

                <a
                  href={item.docUrl}
                  download={item.docUrl.split('/').pop()}
                  className="btn btn-text"
                  style={{ fontSize: '0.85rem' }}
                >
                  {t.education.downloadDoc} ⬇
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
