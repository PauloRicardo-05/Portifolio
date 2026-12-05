import { assetPath } from '../utils/assetPath';

export function Recognition() {
  return (
    <section className="recognition-section" aria-labelledby="recognition-title">
      <div className="container">
        <div className="recognition-card">
          <figure className="recognition-photo">
            <img src={assetPath('/img/Nasa-Space-Apps-Team-2026.jpg')} alt="Equipe X Big Devs reunida no NASA Space Apps Challenge de Uberlândia" />
            <figcaption>Time X Big Devs · NASA Space Apps Uberlândia 2026</figcaption>
          </figure>
          <div className="recognition-content">
            <span className="recognition-kicker">NASA SPACE APPS CHALLENGE · 2026</span>
            <h2 className="recognition-title" id="recognition-title">Global Nominee</h2>
            <p className="recognition-place">3º lugar em Uberlândia</p>
            <p className="recognition-description">Reconhecimento conquistado em equipe na maior cidade-sede do Brasil.</p>
            <span className="recognition-team">Time X Big Devs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
