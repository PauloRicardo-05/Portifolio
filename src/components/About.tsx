import { assetPath } from '../utils/assetPath';

export function About() {
  return (
    <section id="sobre">
      <div className="container">
        <p className="section-label">Sobre mim</p>
        <div className="sobre-grid">
          <figure className="about-photo">
            <img src={assetPath('/img/FotoPaulo-Podcast.jpg')} alt="Paulo Ricardo participando de uma conversa em estúdio" />
            <figcaption>Curiosidade, colaboração e tecnologia.</figcaption>
          </figure>
          <div className="about-content">
            <div className="about-copy">
              <span className="about-kicker">OLHAR DE PRODUTO · BASE TÉCNICA</span>
              <h2 className="about-title">Da experiência na tela ao comportamento do circuito.</h2>
              <p>Gosto de unir design e engenharia: pensar em como uma interface é percebida, construir o front-end que a torna real e explorar o firmware e o hardware que conectam o software ao mundo físico.</p>
              <p>Também participo de maratonas de programação e hackathons. O NASA Space Apps Challenge 2025 e 2026 foram oportunidades para colaborar, planejar e transformar ideias em soluções com meu time.</p>
            </div>
            <div className="about-focus" aria-label="Áreas de interesse">
              <article className="about-focus-card"><span>01</span><div><h3>UI/UX</h3><p>Interfaces intuitivas, acessíveis e confortáveis de usar.</p></div></article>
              <article className="about-focus-card"><span>02</span><div><h3>Front-end</h3><p>Experiências responsivas construídas com cuidado nos detalhes.</p></div></article>
              <article className="about-focus-card"><span>03</span><div><h3>Firmware</h3><p>Software embarcado que dá comportamento a sistemas físicos.</p></div></article>
              <article className="about-focus-card"><span>04</span><div><h3>Hardware</h3><p>Prototipagem e integração entre componentes e software.</p></div></article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
