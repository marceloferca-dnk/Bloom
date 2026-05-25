"use client";

export default function About() {
  return (
    <section id="sobre" className="about-section">
      <div className="container">
        <span className="section-kicker">Sobre a Bloom</span>

        <h2 className="section-title">
          Nossa expertise está em transformar potencial em performance.
        </h2>

        <p className="section-desc">
          A Bloom nasceu em 2019 de uma observação estratégica do mercado,
          identificando uma lacuna crítica na capacitação de times comerciais
          e barreiras estruturais para escalar negócios.
        </p>
      </div>

      <style jsx>{`
        .about-section {
          padding: 110px 0;
          background: #ffffff;
        }

        .about-section .container {
          max-width: 980px;
        }
      `}</style>
    </section>
  );
}