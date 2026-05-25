"use client";

const partners = [
  "UNIJIPA",
  "ACATE",
  "Forma",
  "Óticas",
  "CEBRAC",
  "Instituto Mix",
  "ACIC",
  "Estácio",
  "RedeTV",
  "Sicoob",
  "Hyundai",
  "Ferrari",
];

export default function Partners() {
  const repeatedPartners = [...partners, ...partners];

  return (
    <section className="partners-section">
      <div className="container">
        <div className="partners-header">
          <span className="section-kicker">Clientes & parceiros</span>

          <h2 className="section-title">
            Marcas e instituições que confiam na Bloom.
          </h2>

          <p className="section-desc">
            Empresas, instituições e parceiros que fizeram parte da nossa
            trajetória em projetos de desenvolvimento, performance e crescimento.
          </p>
        </div>

        <div className="partners-marquee" aria-label="Parceiros e clientes da Bloom">
          <div className="partners-track">
            {repeatedPartners.map((partner, index) => (
              <div key={`${partner}-${index}`} className="partner-card">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .partners-section {
          position: relative;
          padding: 100px 0;
          background:
            radial-gradient(circle at 12% 12%, rgba(236, 47, 134, 0.08), transparent 28%),
            radial-gradient(circle at 88% 20%, rgba(255, 122, 61, 0.08), transparent 30%),
            #ffffff;
          overflow: hidden;
        }

        .partners-header {
          max-width: 820px;
          margin-bottom: 46px;
        }

        .partners-header .section-desc {
          max-width: 700px;
        }

        .partners-marquee {
          position: relative;
          overflow: hidden;
          border-radius: 30px;
          padding: 26px 0;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.78));
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 24px 70px rgba(15, 23, 42, 0.06);
        }

        .partners-marquee::before,
        .partners-marquee::after {
          content: "";
          position: absolute;
          top: 0;
          width: 140px;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .partners-marquee::before {
          left: 0;
          background: linear-gradient(90deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }

        .partners-marquee::after {
          right: 0;
          background: linear-gradient(270deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }

        .partners-track {
          display: flex;
          width: max-content;
          gap: 16px;
          animation: partnersScroll 38s linear infinite;
          will-change: transform;
        }

        .partners-marquee:hover .partners-track {
          animation-play-state: paused;
        }

        .partner-card {
          min-width: 170px;
          height: 86px;
          padding: 0 24px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          color: #101828;
          font-size: 17px;
          font-weight: 900;
          letter-spacing: -0.03em;
          box-shadow: 0 14px 36px rgba(15, 23, 42, 0.04);
          transition: all 0.22s ease;
          white-space: nowrap;
        }

        .partner-card:hover {
          transform: translateY(-4px);
          color: var(--pink);
          border-color: rgba(236, 47, 134, 0.24);
          box-shadow: 0 22px 54px rgba(236, 47, 134, 0.12);
        }

        @keyframes partnersScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 720px) {
          .partners-section {
            padding: 84px 0;
          }

          .partners-marquee::before,
          .partners-marquee::after {
            width: 60px;
          }

          .partners-track {
            animation-duration: 32s;
          }

          .partner-card {
            min-width: 145px;
            height: 76px;
            font-size: 15px;
          }
        }
      `}</style>
    </section>
  );
}