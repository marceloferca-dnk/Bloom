"use client";

import { socialLinks } from "../data/social";

const heroStats = [
  { value: "1000+", label: "Clientes Impactados" },
  { value: "15+", label: "Anos de Experiência" },
  { value: "10M+", label: "Em Projetos Realizados" },
  { value: "98%", label: "Satisfação" },
];

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-bg">
        <div className="hero-blob hero-blob-one" />
        <div className="hero-blob hero-blob-two" />
        <div className="hero-blob hero-blob-three" />

        <div className="hero-shape hero-shape-one" />
        <div className="hero-shape hero-shape-two" />
        <div className="hero-shape hero-shape-three" />

        <div className="hero-people people-one" />
        <div className="hero-people people-two" />
        <div className="hero-people people-three" />
      </div>

      <div className="container hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span>✦</span>
            Consultoria Comercial de Alta Performance
          </div>

          <h1>
            Consultoria estratégica para{" "}
            <span>acelerar seus resultados</span> comerciais
          </h1>

          <p>
            Transformamos operações comerciais com metodologias validadas,
            desenvolvimento de equipes e estratégias orientadas à performance.
          </p>

          <div className="hero-actions">
            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="hero-primary"
            >
              Agendar consultoria gratuita
              <span>→</span>
            </a>

            <a href="#servicos" className="hero-secondary">
              <span className="play-icon">▷</span>
              Conhecer serviços
            </a>
          </div>

          <div className="hero-stats">
            {heroStats.map((item) => (
              <div key={item.label} className="hero-stat">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#sobre" className="hero-scroll" aria-label="Rolar para próxima seção">
        <span />
      </a>

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 100vh;
          padding: 140px 0 80px;
          display: flex;
          align-items: center;
          overflow: hidden;
          background:
            linear-gradient(
              180deg,
              rgba(255, 255, 255, 0.94) 0%,
              rgba(255, 240, 246, 0.92) 46%,
              rgba(255, 255, 255, 1) 100%
            );
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .hero-bg::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(236, 47, 134, 0.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(236, 47, 134, 0.045) 1px, transparent 1px);
          background-size: 62px 62px;
          mask-image: linear-gradient(to bottom, black 0%, transparent 84%);
        }

        .hero-blob {
          position: absolute;
          border-radius: 999px;
          filter: blur(18px);
        }

        .hero-blob-one {
          width: 720px;
          height: 720px;
          top: -220px;
          right: -120px;
          background: radial-gradient(circle, rgba(236, 47, 134, 0.22), transparent 62%);
        }

        .hero-blob-two {
          width: 620px;
          height: 620px;
          left: -180px;
          bottom: -180px;
          background: radial-gradient(circle, rgba(255, 122, 61, 0.18), transparent 62%);
        }

        .hero-blob-three {
          width: 520px;
          height: 520px;
          left: 38%;
          top: 18%;
          background: radial-gradient(circle, rgba(139, 63, 242, 0.10), transparent 64%);
        }

        .hero-shape {
          position: absolute;
          opacity: 0.14;
          transform: rotate(-18deg);
        }

        .hero-shape-one {
          width: 260px;
          height: 260px;
          right: 11%;
          top: 22%;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          clip-path: polygon(0 100%, 100% 0, 78% 100%);
        }

        .hero-shape-two {
          width: 360px;
          height: 220px;
          right: 20%;
          bottom: 20%;
          background: linear-gradient(135deg, var(--orange), var(--pink));
          clip-path: polygon(0 70%, 100% 0, 82% 100%, 18% 100%);
        }

        .hero-shape-three {
          width: 240px;
          height: 180px;
          left: 14%;
          bottom: 24%;
          background: linear-gradient(135deg, var(--purple), var(--pink));
          clip-path: polygon(0 64%, 100% 0, 78% 100%, 20% 100%);
        }

        .hero-people {
          position: absolute;
          width: 74px;
          height: 170px;
          opacity: 0.11;
          background: linear-gradient(180deg, #101828, #667085);
          border-radius: 999px 999px 18px 18px;
          filter: blur(0.2px);
        }

        .hero-people::before {
          content: "";
          position: absolute;
          top: -28px;
          left: 19px;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #101828;
        }

        .people-one {
          left: 13%;
          bottom: 12%;
          transform: scale(0.8);
        }

        .people-two {
          right: 16%;
          top: 27%;
          transform: scale(0.75);
        }

        .people-three {
          left: 43%;
          bottom: 28%;
          transform: scale(0.62);
        }

        .hero-inner {
          position: relative;
          z-index: 2;
        }

        .hero-content {
          max-width: 1060px;
          margin: 0 auto;
          text-align: center;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 11px 20px;
          border-radius: 999px;
          color: #ffffff;
          font-size: 13px;
          font-weight: 900;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          box-shadow: 0 18px 40px rgba(236, 47, 134, 0.22);
          margin-bottom: 30px;
        }

        .hero-badge span {
          font-size: 13px;
        }

        .hero h1 {
          font-size: clamp(48px, 7.2vw, 96px);
          line-height: 0.95;
          letter-spacing: -0.08em;
          color: #101014;
          font-weight: 950;
          max-width: 1080px;
          margin: 0 auto;
        }

        .hero h1 span {
          background: linear-gradient(135deg, var(--pink), var(--orange));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .hero p {
          max-width: 760px;
          margin: 28px auto 0;
          color: #667085;
          font-size: clamp(17px, 1.8vw, 22px);
          line-height: 1.65;
          font-weight: 500;
        }

        .hero-actions {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 42px;
        }

        .hero-primary,
        .hero-secondary {
          min-height: 58px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 30px;
          border-radius: 14px;
          font-size: 15px;
          font-weight: 900;
          transition: all 0.22s ease;
        }

        .hero-primary {
          color: #ffffff;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          box-shadow: 0 18px 42px rgba(236, 47, 134, 0.25);
        }

        .hero-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 26px 58px rgba(236, 47, 134, 0.32);
        }

        .hero-secondary {
          color: #101828;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid rgba(16, 24, 40, 0.10);
          backdrop-filter: blur(14px);
          box-shadow: 0 14px 36px rgba(16, 24, 40, 0.06);
        }

        .hero-secondary:hover {
          transform: translateY(-3px);
          border-color: rgba(236, 47, 134, 0.26);
          color: var(--pink);
          box-shadow: 0 22px 48px rgba(16, 24, 40, 0.10);
        }

        .play-icon {
          font-size: 18px;
          line-height: 1;
        }

        .hero-stats {
          max-width: 900px;
          margin: 70px auto 0;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
        }

        .hero-stat {
          padding: 18px 12px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.46);
          border: 1px solid rgba(255, 255, 255, 0.52);
          backdrop-filter: blur(12px);
        }

        .hero-stat strong {
          display: block;
          font-size: clamp(30px, 3.5vw, 46px);
          line-height: 1;
          letter-spacing: -0.06em;
          color: var(--pink);
          margin-bottom: 8px;
        }

        .hero-stat span {
          display: block;
          color: #667085;
          font-size: 13px;
          font-weight: 700;
        }

        .hero-scroll {
          position: absolute;
          z-index: 3;
          left: 50%;
          bottom: 24px;
          transform: translateX(-50%);
          width: 24px;
          height: 42px;
          border-radius: 999px;
          border: 2px solid rgba(236, 47, 134, 0.55);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 8px;
        }

        .hero-scroll span {
          width: 6px;
          height: 12px;
          border-radius: 999px;
          background: var(--pink);
          animation: scrollDot 1.6s ease-in-out infinite;
        }

        @keyframes scrollDot {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }

          50% {
            transform: translateY(12px);
            opacity: 0.45;
          }
        }

        @media (max-width: 860px) {
          .hero {
            padding: 132px 0 78px;
          }

          .hero-stats {
            grid-template-columns: repeat(2, 1fr);
            margin-top: 52px;
          }

          .hero-shape-one {
            right: -10%;
            top: 20%;
          }

          .hero-shape-two {
            right: -8%;
            bottom: 26%;
          }
        }

        @media (max-width: 560px) {
          .hero {
            padding: 120px 0 72px;
          }

          .hero-badge {
            font-size: 11px;
            padding: 10px 14px;
          }

          .hero h1 {
            font-size: 46px;
            letter-spacing: -0.065em;
          }

          .hero p {
            font-size: 16px;
          }

          .hero-actions {
            flex-direction: column;
            align-items: stretch;
            margin-top: 34px;
          }

          .hero-primary,
          .hero-secondary {
            width: 100%;
          }

          .hero-stats {
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .hero-stat {
            padding: 16px 8px;
          }

          .hero-stat strong {
            font-size: 30px;
          }

          .hero-stat span {
            font-size: 12px;
          }

          .people-one,
          .people-two,
          .people-three {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}