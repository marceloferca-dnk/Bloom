"use client";

import { socialLinks } from "../data/social";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <strong>Bloom</strong>

        <nav>
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>

      <style jsx>{`
        .footer {
          padding: 34px 0;
          border-top: 1px solid var(--border);
          background: #ffffff;
        }

        .footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }

        .footer strong {
          color: var(--pink);
          font-size: 22px;
        }

        .footer nav {
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
        }

        .footer a {
          color: var(--muted);
          font-weight: 700;
          font-size: 14px;
        }

        .footer a:hover {
          color: var(--pink);
        }

        @media (max-width: 640px) {
          .footer-inner {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}