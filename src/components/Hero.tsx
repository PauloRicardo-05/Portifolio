import { useEffect, useState } from 'react';
import { assetPath } from '../utils/assetPath';

const titleLines = ['Design, software', 'e hardware,', 'conectados.'];
const titleText = titleLines.join('\n');
const scrambleCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';

export function Hero() {
  const [displayTitle, setDisplayTitle] = useState(titleText);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const characters = Array.from(titleText);
    const revealOrder = characters
      .map((character, index) => /[a-zá-ú]/i.test(character) ? index : -1)
      .filter((index) => index >= 0);

    for (let index = revealOrder.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [revealOrder[index], revealOrder[swapIndex]] = [revealOrder[swapIndex], revealOrder[index]];
    }

    const startedAt = performance.now();
    let timeoutId = 0;

    function revealFrame() {
      const progress = Math.min((performance.now() - startedAt) / 1250, 1);
      const revealedCount = Math.floor(progress * revealOrder.length);
      const revealed = new Set(revealOrder.slice(0, revealedCount));
      const frame = characters.map((character, index) => {
        if (!/[a-zá-ú]/i.test(character) || revealed.has(index)) return character;
        return scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)];
      });

      setDisplayTitle(frame.join(''));

      if (progress < 1) timeoutId = window.setTimeout(revealFrame, 45);
      else setDisplayTitle(titleText);
    }

    revealFrame();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const [firstLine, secondLine, finalLine] = displayTitle.split('\n');

  return (
    <section id="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-main">
            <p className="hero-overline">PORTFÓLIO <span /> PAULO RICARDO</p>
            <p className="hero-available"><span className="hero-dot" />Engenharia da Computação · Ituiutaba, MG</p>
            <h1 className="hero-title" aria-label={titleText.replace(/\n/g, ' ')}>
              <span aria-hidden="true">{firstLine}<br />{secondLine}<br /><em>{finalLine}</em></span>
            </h1>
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
            <img src={assetPath('/img/FotoPaulo-Podcast.jpg')} alt="Paulo Ricardo em um estúdio de podcast" id="hero-photo" />
          </aside>
        </div>
      </div>
    </section>
  );
}

