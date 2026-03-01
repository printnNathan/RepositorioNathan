import styles from './CTASection.module.css';

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <h2>Pronto para iniciar seu projeto?</h2>
        <p>Fale com a equipe e solicite seu orcamento sem compromisso.</p>
        <a
          href="https://wa.me/5511913686502?text=Ola!%20Gostaria%20de%20solicitar%20um%20orcamento."
          target="_blank"
          rel="noreferrer"
          className={styles.button}
        >
          Falar com Especialista
        </a>
      </div>
    </section>
  );
}

export default CTASection;
