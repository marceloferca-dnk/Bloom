"use client";

import { useState } from "react";
import { services } from "../data/services";
import { socialLinks } from "../data/social";

function ServiceIcon({ type }: { type: string }) {
  if (type === "chart") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 17L9 12L13 15L20 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 7H20V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (type === "users") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M16 11C17.66 11 19 9.66 19 8C19 6.34 17.66 5 16 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 11C9.66 11 11 9.66 11 8C11 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11Z" stroke="currentColor" strokeWidth="2" />
        <path d="M2.5 19C3.2 16.7 5.3 15 8 15C10.7 15 12.8 16.7 13.5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 15C16.4 15.1 18.3 16.8 19 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "headset") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 13V11C4 6.58 7.58 3 12 3C16.42 3 20 6.58 20 11V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M4 13C4 11.9 4.9 11 6 11H7V17H6C4.9 17 4 16.1 4 15V13Z" stroke="currentColor" strokeWidth="2" />
        <path d="M20 13C20 11.9 19.1 11 18 11H17V17H18C19.1 17 20 16.1 20 15V13Z" stroke="currentColor" strokeWidth="2" />
        <path d="M17 17C17 19.2 15.2 21 13 21H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "mic") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 14C14.2 14 16 12.2 16 10V6C16 3.8 14.2 2 12 2C9.8 2 8 3.8 8 6V10C8 12.2 9.8 14 12 14Z" stroke="currentColor" strokeWidth="2" />
        <path d="M5 10C5 13.9 8.1 17 12 17C15.9 17 19 13.9 19 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 17V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 22H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M9 4C6.8 4 5 5.8 5 8C5 9.2 5.5 10.2 6.3 11C5.5 11.8 5 12.8 5 14C5 16.2 6.8 18 9 18C9.7 18 10.4 17.8 11 17.5V6.5C10.4 6.2 9.7 4 9 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M15 4C17.2 4 19 5.8 19 8C19 9.2 18.5 10.2 17.7 11C18.5 11.8 19 12.8 19 14C19 16.2 17.2 18 15 18C14.3 18 13.6 17.8 13 17.5V6.5C13.6 6.2 14.3 4 15 4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 10H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 14H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Services() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleService = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="servicos" className="services-section">
      <div className="container">
        <div className="services-heading">
          <div>
            <span className="section-kicker">Soluções Bloom</span>
            <h2 className="section-title">
              Estratégia, pessoas e atendimento para negócios que querem escalar.
            </h2>
          </div>

          <p>
            Escolha uma solução para ver os detalhes. Cada projeto é construído
            de forma personalizada, com foco em crescimento comercial,
            desenvolvimento de equipes e experiência do cliente.
          </p>
        </div>

        <div className="services-layout">
          {services.map((service, index) => {
            const isOpen = openId === service.id;

            return (
              <article
                key={service.id}
                className={`service-card ${isOpen ? "service-card--open" : ""}`}
                style={{ "--service-gradient": service.gradient } as React.CSSProperties}
              >
                <div className="service-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="service-main">
                  <div className="service-icon">
                    <ServiceIcon type={service.icon} />
                  </div>

                  <div className="service-content">
                    <span>{service.eyebrow}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>

                    <button
                      type="button"
                      className="service-toggle"
                      onClick={() => toggleService(service.id)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? "Ver menos" : "Ver detalhes"}
                      <svg
                        className={isOpen ? "chevron chevron--open" : "chevron"}
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="service-details">
                    <div className="details-card">
                      <strong>Inclui:</strong>
                      <ul>
                        {service.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="services-bottom">
          <div>
            <strong>Não sabe por onde começar?</strong>
            <span>
              A Bloom pode diagnosticar o cenário atual e indicar o melhor caminho.
            </span>
          </div>

          <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">
            Solicitar proposta personalizada
            <span>→</span>
          </a>
        </div>
      </div>

      <style jsx>{`
        .services-section {
          position: relative;
          padding: 120px 0;
          background:
            radial-gradient(circle at 12% 8%, rgba(236, 47, 134, 0.08), transparent 26%),
            radial-gradient(circle at 90% 18%, rgba(255, 122, 61, 0.08), transparent 28%),
            linear-gradient(180deg, #ffffff 0%, #fff7fb 100%);
          overflow: hidden;
        }

        .services-heading {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 48px;
          align-items: end;
          margin-bottom: 48px;
        }

        .services-heading h2 {
          max-width: 780px;
        }

        .services-heading > p {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.75;
          margin-bottom: 8px;
        }

        .services-layout {
          display: grid;
          gap: 18px;
        }

        .service-card {
          position: relative;
          display: grid;
          grid-template-columns: 72px 1fr;
          gap: 22px;
          padding: 26px;
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.86);
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 18px 60px rgba(15, 23, 42, 0.055);
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .service-card::before {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.6)),
            radial-gradient(circle at top right, rgba(236, 47, 134, 0.08), transparent 32%);
          opacity: 0;
          transition: opacity 0.25s ease;
        }

        .service-card::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--service-gradient);
          opacity: 0.75;
        }

        .service-card:hover,
        .service-card--open {
          transform: translateY(-4px);
          border-color: rgba(236, 47, 134, 0.2);
          box-shadow: 0 30px 90px rgba(236, 47, 134, 0.12);
        }

        .service-card:hover::before,
        .service-card--open::before {
          opacity: 1;
        }

        .service-number {
          position: relative;
          z-index: 1;
          font-size: 14px;
          font-weight: 900;
          color: var(--pink);
          letter-spacing: 0.08em;
          padding-top: 8px;
        }

        .service-main {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 64px 1fr;
          gap: 20px;
          align-items: start;
        }

        .service-icon {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          background: var(--service-gradient);
          box-shadow: 0 16px 34px rgba(236, 47, 134, 0.18);
        }

        .service-content span {
          display: block;
          color: var(--pink);
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 8px;
        }

        .service-content h3 {
          font-size: clamp(24px, 3vw, 36px);
          line-height: 1.05;
          letter-spacing: -0.05em;
          color: var(--black);
          margin-bottom: 12px;
        }

        .service-content p {
          color: #475467;
          font-size: 15px;
          line-height: 1.7;
          max-width: 680px;
        }

        .service-toggle {
          margin-top: 18px;
          border: 0;
          background: transparent;
          color: var(--pink);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-weight: 900;
          padding: 0;
        }

        .chevron {
          transition: transform 0.2s ease;
        }

        .chevron--open {
          transform: rotate(180deg);
        }

        .service-details {
          position: relative;
          z-index: 1;
          grid-column: 2 / -1;
          margin-top: -2px;
          animation: detailsIn 0.22s ease both;
        }

        .details-card {
          margin-left: 84px;
          padding: 22px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(15, 23, 42, 0.08);
        }

        .details-card strong {
          display: block;
          font-size: 13px;
          color: var(--black);
          margin-bottom: 14px;
        }

        .details-card ul {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px 20px;
        }

        .details-card li {
          position: relative;
          color: #475467;
          font-size: 14px;
          line-height: 1.5;
          padding-left: 18px;
        }

        .details-card li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 8px;
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: var(--service-gradient);
        }

        .services-bottom {
          margin-top: 34px;
          padding: 26px;
          border-radius: 28px;
          background: #ffffff;
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow: 0 18px 60px rgba(15, 23, 42, 0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .services-bottom strong {
          display: block;
          color: var(--black);
          font-size: 18px;
          margin-bottom: 4px;
        }

        .services-bottom span {
          display: block;
          color: var(--muted);
          line-height: 1.5;
        }

        @keyframes detailsIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 900px) {
          .services-heading {
            grid-template-columns: 1fr;
            gap: 18px;
          }

          .service-card {
            grid-template-columns: 1fr;
          }

          .service-number {
            display: none;
          }

          .service-details {
            grid-column: 1;
          }

          .details-card {
            margin-left: 0;
          }
        }

        @media (max-width: 640px) {
          .services-section {
            padding: 86px 0;
          }

          .service-card {
            padding: 22px;
            border-radius: 24px;
          }

          .service-main {
            grid-template-columns: 1fr;
          }

          .details-card ul {
            grid-template-columns: 1fr;
          }

          .services-bottom {
            flex-direction: column;
            align-items: stretch;
          }

          .services-bottom a {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}