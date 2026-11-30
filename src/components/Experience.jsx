// import { useState } from 'react';

export default function Experience({ t /*, lang, onOpenDoc */ }) {
  /*
  const [selectedAttestationLangs, setSelectedAttestationLangs] = useState({
    toppack: lang,
    bonprix: lang,
  });

  const langPills = [
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'tr', label: 'Türkçe' },
  ];

  const handleLangSelect = (itemId, code) => {
    setSelectedAttestationLangs(prev => ({ ...prev, [itemId]: code }));
  };

  const handleOpenAttestation = (item) => {
    const chosenLang = selectedAttestationLangs[item.id] || lang || 'fr';
    onOpenDoc({
      title: `${item.company} — ${item.role}`,
      subtitle: `${t.experience.title} (${item.period})`,
      multiLangBase: item.attestationBase,
      docLang: chosenLang,
      downloadName: `Attestation_${item.id}_${chosenLang}.pdf`,
    });
  };

  const handleOpenCompanyDocs = (item) => {
    onOpenDoc({
      title: item.docTitle || `${item.company} — Company Documents`,
      subtitle: `${item.company} · Nouakchott, Mauritania`,
      url: item.docUrl,
      downloadName: 'Elhilal_Dev_Company_Documents.pdf',
    });
  };
  */

  return (
    <section id="experience" className="experience-section">
      <div className="section-header fade-up">
        <span className="section-label">02. {t.experience.title}</span>
        <h2 className="section-title">{t.experience.subtitle}</h2>
      </div>

      <div className="experience-timeline">
        {t.experience.items.map((item, index) => {
          /*
          const chosenLang = selectedAttestationLangs[item.id] || lang;
          const attestationUrl = item.hasAttestation
            ? `${item.attestationBase}${chosenLang}.pdf`
            : null;
          */

          return (
            <div key={item.id} className={`experience-card fade-up delay-${(index % 3) + 1}`}>
              <div className="experience-header-wrap">
                <div className="experience-main-info">
                  <div className="experience-company-row">
                    <h3 className="experience-company">{item.company}</h3>
                    <span className="experience-period-badge">{item.period}</span>
                  </div>
                  <h4 className="experience-role">{item.role}</h4>
                  <div className="experience-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>

              <p className="experience-desc">{item.desc}</p>

              {item.skills && (
                <div className="experience-skills">
                  {item.skills.map((skill, si) => (
                    <span key={si} className="tech-item">{skill}</span>
                  ))}
                </div>
              )}

              {/* Belgeler hazır olduğunda tekrar aktif edilecek */}
              {/*
              <div className="experience-docs-box">
                {item.hasCompanyDocs && (
                  <div className="experience-doc-actions">
                    <button
                      type="button"
                      className="btn btn-outline experience-doc-btn"
                      onClick={() => handleOpenCompanyDocs(item)}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <polyline points="10 9 9 9 8 9"></polyline>
                      </svg>
                      <span>{t.experience.companyDocs}</span>
                      <span className="doc-btn-hint">↗</span>
                    </button>
                    <a
                      href={item.docUrl}
                      download="Elhilal_Dev_Company_Documents.pdf"
                      className="btn btn-text"
                      style={{ fontSize: '0.85rem' }}
                    >
                      {t.docsModal.download} ⬇
                    </a>
                  </div>
                )}

                {item.hasAttestation && (
                  <div className="experience-attestation-group">
                    <div className="attestation-controls">
                      <div className="attestation-lang-pills">
                        <span className="attestation-label">{t.experience.selectLang}:</span>
                        {langPills.map((l) => (
                          <button
                            key={l.code}
                            type="button"
                            className={`attestation-pill ${chosenLang === l.code ? 'active' : ''}`}
                            onClick={() => handleLangSelect(item.id, l.code)}
                            title={`Select ${l.label}`}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>

                      <div className="attestation-buttons">
                        <button
                          type="button"
                          className="btn btn-outline experience-doc-btn"
                          onClick={() => handleOpenAttestation(item)}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                          </svg>
                          <span>{t.experience.viewAttestation}</span>
                          <span className="lang-tag-inline">({chosenLang.toUpperCase()})</span>
                          <span className="doc-btn-hint">↗</span>
                        </button>

                        <a
                          href={attestationUrl}
                          download={`Attestation_${item.id}_${chosenLang}.pdf`}
                          className="btn btn-text"
                          style={{ fontSize: '0.85rem' }}
                          title={`${t.experience.downloadAttestation} (${chosenLang.toUpperCase()})`}
                        >
                          {t.docsModal.download} ⬇
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              */}
            </div>
          );
        })}
      </div>
    </section>
  );
}
