"use client";

const numbers = [
  {
    value: "1000+",
    label: "Clientes Impactados",
    description: "Pessoas e empresas alcançadas por treinamentos, consultorias e experiências Bloom.",
  },
  {
    value: "15+",
    label: "Anos de Experiência",
    description: "Vivência prática em vendas, liderança, atendimento, varejo, cosméticos e franchising.",
  },
  {
    value: "10M+",
    label: "Em Projetos Realizados",
    description: "Projetos comerciais e estratégicos com foco em performance e crescimento sustentável.",
  },
  {
    value: "98%",
    label: "Satisfação",
    description: "Índice de aprovação em experiências conduzidas com metodologia, proximidade e resultado.",
  },
];

export default function Numbers() {
  return (
    <section id="numeros" className="numbers-section">
      <div className="numbers-bg" />

      <div className="container">
        <div className="numbers-header">
          <span className="section-kicker">Resultados</span>

          <h2 className="section-title">
            Números que refletem impacto, experiência e confiança.
          </h2>

          <p className="section-desc">
            A Bloom combina visão estratégica, desenvolvimento de pessoas e foco em performance
            para gerar resultados mensuráveis em diferentes contextos comerciais.
          </p>
        </div>

        <div className="numbers-grid">
          {numbers.map((item, index) => (
            <article key={item.label} className="number-card">
              <div className="number-index">
                {String(index + 1).padStart(2, "0")}
              </div>

              <strong>{item.value}</strong>
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .numbers-section {
          position: relative;
          padding: 120px 0;
          background:
            radial-gradient(circle at 12% 12%, rgba(236, 47, 134, 0.12), transparent 30%),
            radial-gradient(circle at 90% 20%, rgba(255, 122, 61, 0.12), transparent 32%),
            linear-gradient(180deg, #fff7fb 0%, #ffffff 100%);
          overflow: hidden;
        }

        .numbers-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(16, 24, 40, 0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 24, 40, 0.035) 1px, transparent 1px);
          background-size: 58px 58px;
          mask-image: linear-gradient(to bottom, black 0%, transparent 88%);
          pointer-events: none;
        }

        .numbers-header {
          position: relative;
          z-index: 1;
          max-width: 860px;
          margin-bottom: 52px;
        }

        .numbers-header .section-desc {
          max-width: 720px;
        }

        .numbers-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .number-card {
          position: relative;
          min-height: 290px;
          padding: 28px;
          border-radius: 30px;
          background:
            linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.78));
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 20px 60px rgba(15, 23, 42, 0.06);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .number-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top right, rgba(236, 47, 134, 0.16), transparent 36%),
            radial-gradient(circle at bottom left, rgba(255, 122, 61, 0.14), transparent 32%);
          opacity: 0;
          transition: opacity 0.25s ease;
        }

        .number-card::after {
          content: "";
          position: absolute;
          left: 28px;
          right: 28px;
          bottom: 0;
          height: 4px;
          border-radius: 999px 999px 0 0;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          opacity: 0.9;
        }

        .number-card:hover {
          transform: translateY(-8px);
          border-color: rgba(236, 47, 134, 0.22);
          box-shadow: 0 34px 86px rgba(236, 47, 134, 0.14);
        }

        .number-card:hover::before {
          opacity: 1;
        }

        .number-index {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--pink);
          background: rgba(236, 47, 134, 0.08);
          font-size: 13px;
          font-weight: 900;
          margin-bottom: 34px;
        }

        .number-card strong {
          position: relative;
          z-index: 1;
          display: block;
          font-size: clamp(42px, 5vw, 68px);
          line-height: 0.9;
          letter-spacing: -0.07em;
          color: transparent;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          -webkit-background-clip: text;
          background-clip: text;
          margin-bottom: 18px;
        }

        .number-card h3 {
          position: relative;
          z-index: 1;
          font-size: 20px;
          line-height: 1.15;
          letter-spacing: -0.035em;
          color: var(--black);
          margin-bottom: 12px;
        }

        .number-card p {
          position: relative;
          z-index: 1;
          color: #667085;
          font-size: 14px;
          line-height: 1.65;
        }

        @media (max-width: 1020px) {
          .numbers-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 620px) {
          .numbers-section {
            padding: 86px 0;
          }

          .numbers-grid {
            grid-template-columns: 1fr;
          }

          .number-card {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
}