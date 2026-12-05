import { publications } from '../data/publications';

export function Publications() {
  return (
    <section id="publicacoes">
      <div className="container">
        <p className="section-label">Produção acadêmica</p>
        <p className="publications-intro">Artigos, resumos expandidos e outros trabalhos acadêmicos.</p>
        <div className="publications-grid">
          {publications.length === 0 ? (
            <article className="publication-empty">
              <h3 className="publication-empty-title">Publicações em breve</h3>
              <p className="publication-empty-copy">Esta área será atualizada com os trabalhos acadêmicos publicados.</p>
            </article>
          ) : publications.map((publication) => (
            <article className="publication-card" key={`${publication.year}-${publication.title}`}>
              <span className="publication-kind">{publication.kind}</span>
              <h3 className="publication-title">{publication.title}</h3>
              <p className="publication-meta">{publication.year}{publication.venue ? ` · ${publication.venue}` : ''}</p>
              <p className="publication-summary">{publication.summary}</p>
              {publication.url && <a className="publication-link" href={publication.url} target="_blank" rel="noopener noreferrer">Acessar publicação</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
