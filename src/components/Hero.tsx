import { assetPath } from '../utils/assetPath';

export function Hero() {
  return (
    <section id="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-overline">PORTFÓLIO <span /> PAULO RICARDO</p>
            <p className="hero-available"><span className="hero-dot" />Engenharia da Computação · Ituiutaba, MG</p>
            <h1 className="hero-title">Design, software<br />e hardware,<br /><em>conectados.</em></h1>
            <p className="hero-desc">Sou estudante de Engenharia da Computação e gosto de levar ideias do conceito à interface — e da interface ao hardware. Meu foco está em criar experiências digitais claras e soluções que ganham vida no mundo físico.</p>
            <div className="hero-specialties" aria-label="Áreas de interesse">
              <span>UI/UX</span><span>Front-end</span><span>Firmware</span><span>Hardware</span>
            </div>
            <div className="hero-actions">
              <a href="#projetos" className="btn btn-primary">Ver projetos<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></a>
              <a id="cv-link" href={assetPath('/cv/curriculo-de-paulo-ricardo.pdf')} className="btn btn-secondary" download="curriculo-de-paulo-ricardo.pdf">Baixar CV<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></a>
            </div>
          </div>
          <aside className="hero-photo">
            <img src={assetPath('/img/FotoPaulo.jpeg')} alt="Paulo Ricardo" id="hero-photo" />
            <div className="hero-accolade">
              <span className="hero-accolade-label">NASA SPACE APPS · 2026</span>
              <strong>Global Nominee</strong>
              <span>3º lugar · Uberlândia</span>
              <small>Time X Big Dev · maior cidade-sede do Brasil</small>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

