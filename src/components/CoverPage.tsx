interface CoverPageProps {
  onEnter: () => void;
}

export function CoverPage({ onEnter }: CoverPageProps) {
  return (
    <section className="cover-screen cover-with-photo">
      <div className="cover-photo-bg" aria-hidden="true" />
      <div className="cover-left-gradient" aria-hidden="true" />

      <div className="cover-content-layer">
        <header className="cover-topbar">
          <div className="cover-brand">
            <span>Arhanova</span>
            <small>LIFESTYLE &amp; SCENT</small>
          </div>

          <button type="button" className="cover-pill-btn" onClick={onEnter}>
            Masuk Katalog →
          </button>
        </header>

        <div className="cover-main">
          <div className="cover-left">
            <div className="cover-eyebrow">
              <span className="eyebrow-line" />
              <span>KURASI GAYA HIDUP &amp; AROMA</span>
            </div>

            <h1 className="cover-headline">
              Ruang &amp; Gaya
              <br />
              yang Terasa Pas
            </h1>

            <p className="cover-subtext">
              Arhanova menghadirkan parfum berkarakter, baju harian, celana, dan
              sepatu pilihan dengan nuansa tenang, rapi, dan fungsional untuk
              aktivitas sehari-hari.
            </p>

            <div className="cover-actions">
              <button
                type="button"
                className="btn-cover-primary"
                onClick={onEnter}
              >
                Jelajahi Arhanova →
              </button>
            </div>

            <div className="cover-metrics">
              <div className="metric-item">
                <strong>4+</strong>
                <span>Kategori utama</span>
              </div>
              <div className="metric-divider" />
              <div className="metric-item">
                <strong>8</strong>
                <span>Produk kurasi</span>
              </div>
              <div className="metric-divider" />
              <div className="metric-item">
                <strong>100%</strong>
                <span>Fokus detail &amp; rasa</span>
              </div>
            </div>
          </div>
        </div>

        <footer className="cover-footer">
          <div className="cover-eyebrow">
            <span className="eyebrow-line" />
            <span>ARHANOVA • LIFESTYLE &amp; SCENT</span>
          </div>
        </footer>
      </div>
    </section>
  );
}