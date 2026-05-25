"use client";

import { socialLinks } from "../data/social";

export default function Contact() {
  return (
    <section id="contato" className="contact-section">
      <div className="container contact-card">
        <span className="section-kicker">Contato</span>
        <h2 className="section-title">Vamos acelerar seus resultados?</h2>
        <p className="section-desc">
          Fale com a Bloom e solicite uma proposta personalizada para sua empresa.
        </p>

        <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer" className="btn-primary">
          Chamar no WhatsApp
          <span>→</span>
        </a>
      </div>

      <style jsx>{`
        .contact-section {
          padding: 110px 0;
          background: var(--soft);
        }

        .contact-card {
          text-align: center;
          padding: 70px 40px;
          border-radius: 34px;
          background: white;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
        }

        .contact-card a {
          margin-top: 28px;
        }
      `}</style>
    </section>
  );
}