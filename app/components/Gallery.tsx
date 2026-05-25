"use client";

import { socialLinks } from "../data/social";

const instagramPosts = [
  {
    title: "Estratégia Comercial",
    category: "Comercial",
    gradient: "linear-gradient(135deg, #ec2f86, #ff7a3d)",
  },
  {
    title: "Performance de Equipes",
    category: "Desenvolvimento",
    gradient: "linear-gradient(135deg, #8b3ff2, #ec2f86)",
  },
  {
    title: "Atendimento de Excelência",
    category: "Experiência",
    gradient: "linear-gradient(135deg, #ff7a3d, #ffb000)",
  },
  {
    title: "Recrutamento Estratégico",
    category: "Talentos",
    gradient: "linear-gradient(135deg, #5b6cff, #8b3ff2)",
  },
  {
    title: "Palestras & Eventos",
    category: "Inspiração",
    gradient: "linear-gradient(135deg, #ec2f86, #c9166a)",
  },
  {
    title: "Mentorias Bloom",
    category: "Crescimento",
    gradient: "linear-gradient(135deg, #ff8a2a, #ec2f86)",
  },
];

export default function Gallery() {
  return (
    <section id="galeria" className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <div>
            <span className="section-kicker">Instagram</span>
            <h2 className="section-title">
              Conteúdos, bastidores e insights da Bloom.
            </h2>
          </div>

          <p>
            Acompanhe conteúdos sobre vendas, atendimento, liderança,
            recrutamento e desenvolvimento de equipes no Instagram oficial.
          </p>
        </div>

        <div className="instagram-frame">
          <div className="instagram-topbar">
            <div className="instagram-profile">
              <div className="profile-mark">✿</div>
              <div>
                <strong>@camilazapattaoficial</strong>
                <span>Bloom Consultoria</span>
              </div>
            </div>

            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              className="instagram-link"
            >
              Ver Instagram
              <span>→</span>
            </a>
          </div>

          <div className="instagram-grid">
            {instagramPosts.map((post, index) => (
              <a
                key={post.title}
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="instagram-card"
                style={{ "--post-gradient": post.gradient } as React.CSSProperties}
              >
                <div className="post-bg" />
                <div className="post-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="post-content">
                  <span>{post.category}</span>
                  <h3>{post.title}</h3>
                </div>

                <div className="post-hover">
                  Abrir no Instagram
                  <span>↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="gallery-note">
          <p>
            Para puxar posts reais automaticamente, depois conectamos com a API
            oficial do Instagram ou usamos um widget externo.
          </p>
        </div>
      </div>

      <style jsx>{`
        .gallery-section {
          position: relative;
          padding: 120px 0;
          background:
            radial-gradient(circle at 15% 15%, rgba(236, 47, 134, 0.08), transparent 28%),
            radial-gradient(circle at 90% 30%, rgba(255, 122, 61, 0.08), transparent 30%),
            #ffffff;
          overflow: hidden;
        }

        .gallery-header {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: end;
          margin-bottom: 46px;
        }

        .gallery-header p {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
          margin-bottom: 8px;
        }

        .instagram-frame {
          border-radius: 34px;
          border: 1px solid rgba(15, 23, 42, 0.08);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.78)),
            radial-gradient(circle at top left, rgba(236, 47, 134, 0.08), transparent 34%);
          box-shadow: 0 28px 90px rgba(15, 23, 42, 0.08);
          padding: 24px;
        }

        .instagram-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          margin-bottom: 22px;
        }

        .instagram-profile {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .profile-mark {
          width: 52px;
          height: 52px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 32px;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          box-shadow: 0 16px 34px rgba(236, 47, 134, 0.22);
        }

        .instagram-profile strong {
          display: block;
          color: var(--black);
          font-size: 16px;
          margin-bottom: 3px;
        }

        .instagram-profile span {
          color: var(--muted);
          font-size: 13px;
          font-weight: 700;
        }

        .instagram-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--pink);
          font-weight: 900;
          padding: 12px 16px;
          border-radius: 999px;
          background: rgba(236, 47, 134, 0.08);
          transition: all 0.2s ease;
        }

        .instagram-link:hover {
          color: white;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          transform: translateY(-2px);
        }

        .instagram-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .instagram-card {
          position: relative;
          min-height: 260px;
          border-radius: 26px;
          overflow: hidden;
          background: var(--post-gradient);
          color: white;
          isolation: isolate;
          box-shadow: 0 18px 48px rgba(15, 23, 42, 0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .instagram-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 28px 70px rgba(236, 47, 134, 0.18);
        }

        .post-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 30% 20%, rgba(255,255,255,0.38), transparent 18%),
            radial-gradient(circle at 70% 80%, rgba(255,255,255,0.22), transparent 22%);
          z-index: -1;
        }

        .post-bg::before {
          content: "✿";
          position: absolute;
          right: -10px;
          bottom: -38px;
          font-size: 160px;
          line-height: 1;
          opacity: 0.16;
        }

        .post-number {
          position: absolute;
          top: 20px;
          right: 20px;
          font-size: 13px;
          font-weight: 900;
          opacity: 0.75;
        }

        .post-content {
          position: absolute;
          left: 22px;
          right: 22px;
          bottom: 24px;
        }

        .post-content span {
          display: block;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 8px;
          opacity: 0.88;
        }

        .post-content h3 {
          font-size: 28px;
          line-height: 1.05;
          letter-spacing: -0.04em;
          max-width: 240px;
        }

        .post-hover {
          position: absolute;
          inset: auto 18px 18px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(12px);
          font-size: 13px;
          font-weight: 900;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.22s ease;
        }

        .instagram-card:hover .post-hover {
          opacity: 1;
          transform: translateY(0);
        }

        .gallery-note {
          margin-top: 18px;
          text-align: center;
        }

        .gallery-note p {
          color: var(--soft-muted);
          font-size: 13px;
        }

        @media (max-width: 960px) {
          .gallery-header {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .instagram-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 620px) {
          .gallery-section {
            padding: 86px 0;
          }

          .instagram-frame {
            padding: 16px;
            border-radius: 26px;
          }

          .instagram-topbar {
            flex-direction: column;
            align-items: stretch;
          }

          .instagram-link {
            justify-content: center;
          }

          .instagram-grid {
            grid-template-columns: 1fr;
          }

          .instagram-card {
            min-height: 230px;
          }
        }
      `}</style>
    </section>
  );
}