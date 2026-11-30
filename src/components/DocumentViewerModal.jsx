import { useEffect } from 'react';

export default function DocumentViewerModal({ doc, onClose, t, onDocLangChange }) {
  useEffect(() => {
    if (!doc) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const langList = [
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'tr', label: 'Türkçe' },
  ];

  const activeDocUrl = doc.multiLangBase && doc.docLang
    ? `${doc.multiLangBase}${doc.docLang}.pdf`
    : doc.url;

  const downloadFilename = doc.downloadName || activeDocUrl.split('/').pop() || 'document.pdf';

  return (
    <div
      className="modal-overlay open doc-viewer-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className="doc-viewer-modal">
        {/* Header */}
        <div className="doc-viewer-header">
          <div className="doc-viewer-title-group">
            <span className="doc-badge">PDF DOCUMENT</span>
            <h3 className="doc-title">{doc.title}</h3>
            {doc.subtitle && <p className="doc-subtitle">{doc.subtitle}</p>}
          </div>

          {/* Multi-language Selector if applicable */}
          {doc.multiLangBase && (
            <div className="doc-lang-selector">
              <span className="doc-lang-label">
                {t?.docsModal?.langLabel || 'Language'}:
              </span>
              <div className="doc-lang-pills">
                {langList.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    className={`doc-lang-pill ${doc.docLang === l.code ? 'active' : ''}`}
                    onClick={() => onDocLangChange && onDocLangChange(l.code)}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="doc-viewer-actions">
            <a
              href={activeDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline doc-action-btn"
              title={t?.docsModal?.openNewTab || 'Open in new tab'}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
              <span>{t?.docsModal?.openNewTab || 'Open Tab'}</span>
            </a>

            <a
              href={activeDocUrl}
              download={downloadFilename}
              className="btn btn-primary doc-action-btn"
              title={t?.docsModal?.download || 'Download'}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              <span>{t?.docsModal?.download || 'Download'}</span>
            </a>

            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label={t?.docsModal?.close || 'Close'}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Body Preview */}
        <div className="doc-viewer-body">
          <iframe
            src={`${activeDocUrl}#toolbar=0&navpanes=0`}
            title={doc.title}
            className="doc-iframe"
          />

          <div className="doc-mobile-fallback">
            <p>
              Preview rendered above. If not visible on your mobile browser, you can directly:
            </p>
            <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center', marginTop: '0.8rem' }}>
              <a href={activeDocUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                {t?.docsModal?.openNewTab || 'Open PDF in Tab'} ↗
              </a>
              <a href={activeDocUrl} download={downloadFilename} className="btn btn-primary">
                {t?.docsModal?.download || 'Download PDF'} ⬇
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
