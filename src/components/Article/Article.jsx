import styles from './Article.module.css';

function Article() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.content}>
        <h1>Max Portoes Automaticos</h1>
        <p>
          Solucoes completas em serralheria com qualidade, seguranca e
          profissionalismo em Cajamar/SP.
        </p>
        <a
          className={styles.cta}
          href="https://wa.me/5511913686502?text=Ola!%20Gostaria%20de%20solicitar%20um%20orcamento."
          target="_blank"
          rel="noreferrer"
        >
          Solicitar Orcamento
        </a>
      </div>
    </section>
  );
}

export default Article;
