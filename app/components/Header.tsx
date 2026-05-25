"use client";

import { useEffect, useState } from "react";
import { socialLinks } from "../data/social";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#numeros", label: "Números" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="header-inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">✿</span>
          <span>Bloom</span>
        </a>

        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="desktop-actions">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noreferrer"
            className="social-action social-action--instagram"
          >
            Instagram
          </a>

          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-action social-action--linkedin"
          >
            LinkedIn
          </a>

          <a
            className="header-cta"
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        </div>

        <button
          className={`menu-btn ${open ? "menu-btn--open" : ""}`}
          type="button"
          aria-label="Abrir menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className={`mobile-nav ${open ? "mobile-nav--open" : ""}`}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}

        <div className="mobile-socials">
          <a
            href={socialLinks.instagram}
            target="_blank"
            rel="noreferrer"
            className="social-action social-action--instagram"
            onClick={() => setOpen(false)}
          >
            Instagram
          </a>

          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-action social-action--linkedin"
            onClick={() => setOpen(false)}
          >
            LinkedIn
          </a>

          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="header-cta"
            onClick={() => setOpen(false)}
          >
            WhatsApp
          </a>
        </div>
      </nav>

      <style jsx>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.82);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(15, 23, 42, 0.06);
          transition: all 0.25s ease;
        }

        .site-header--scrolled {
          background: rgba(255, 255, 255, 0.96);
          box-shadow: 0 12px 36px rgba(15, 23, 42, 0.08);
        }

        .header-inner {
          width: min(1180px, calc(100% - 48px));
          height: 74px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 24px;
          font-weight: 900;
          color: var(--pink);
          letter-spacing: -0.04em;
          flex-shrink: 0;
        }

        .brand-mark {
          width: 36px;
          height: 36px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 34px;
          line-height: 1;
          background: linear-gradient(135deg, var(--pink), var(--orange));
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          flex: 1;
        }

        .desktop-nav a {
          color: #3f3f46;
          font-size: 14px;
          font-weight: 700;
          padding: 10px 12px;
          border-radius: 999px;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .desktop-nav a:hover {
          color: var(--pink);
          background: rgba(236, 47, 134, 0.08);
        }

        .desktop-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .desktop-actions a,
        .mobile-socials a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 800;
          border: 1px solid var(--border);
          padding: 10px 14px;
          border-radius: 999px;
          background: white;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .desktop-actions a:hover,
        .mobile-socials a:hover {
          transform: translateY(-1px);
        }

        .social-action--instagram {
          color: #e1306c;
          border-color: rgba(225, 48, 108, 0.24) !important;
        }

        .social-action--instagram:hover {
          color: #ffffff;
          background: #e1306c;
          border-color: #e1306c !important;
          box-shadow: 0 12px 26px rgba(225, 48, 108, 0.22);
        }

        .social-action--linkedin {
          color: #0a66c2;
          border-color: rgba(10, 102, 194, 0.24) !important;
        }

        .social-action--linkedin:hover {
          color: #ffffff;
          background: #0a66c2;
          border-color: #0a66c2 !important;
          box-shadow: 0 12px 26px rgba(10, 102, 194, 0.22);
        }

        .header-cta {
          color: white !important;
          border: 0 !important;
          background: linear-gradient(135deg, var(--pink), var(--orange)) !important;
          box-shadow: 0 12px 26px rgba(236, 47, 134, 0.22);
        }

        .header-cta:hover {
          color: white !important;
          box-shadow: 0 16px 32px rgba(236, 47, 134, 0.3);
        }

        .menu-btn {
          display: none;
          width: 42px;
          height: 42px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: white;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .menu-btn span {
          width: 20px;
          height: 2px;
          border-radius: 999px;
          background: var(--text);
          transition: all 0.2s ease;
        }

        .menu-btn--open span:nth-child(1) {
          transform: translateY(7px) rotate(45deg);
        }

        .menu-btn--open span:nth-child(2) {
          opacity: 0;
        }

        .menu-btn--open span:nth-child(3) {
          transform: translateY(-7px) rotate(-45deg);
        }

        .mobile-nav {
          display: none;
        }

        .mobile-socials {
          display: grid;
          grid-template-columns: 1fr;
          gap: 8px;
          margin-top: 10px;
        }

        @media (max-width: 1040px) {
          .desktop-nav a {
            font-size: 13px;
            padding: 9px 9px;
          }

          .desktop-actions {
            gap: 7px;
          }

          .desktop-actions a {
            padding: 9px 11px;
          }
        }

        @media (max-width: 920px) {
          .header-inner {
            width: min(100% - 32px, 1180px);
          }

          .desktop-nav,
          .desktop-actions {
            display: none;
          }

          .menu-btn {
            display: inline-flex;
          }

          .mobile-nav {
            display: none;
            width: min(100% - 32px, 1180px);
            margin: 0 auto 16px;
            padding: 14px;
            border: 1px solid var(--border);
            border-radius: 22px;
            background: white;
            box-shadow: var(--shadow);
          }

          .mobile-nav--open {
            display: grid;
            gap: 6px;
          }

          .mobile-nav > a {
            padding: 13px 12px;
            border-radius: 14px;
            color: var(--text);
            font-weight: 800;
          }

          .mobile-nav > a:hover {
            color: var(--pink);
            background: rgba(236, 47, 134, 0.08);
          }

          .mobile-socials a {
            width: 100%;
            padding: 12px 14px;
          }
        }
      `}</style>
    </header>
  );
}