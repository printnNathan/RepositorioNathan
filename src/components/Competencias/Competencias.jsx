import styles from './Competencias.module.css';
import portfolioIcon from '../../assets/icons/code_icon.png';

const items = [1, 2, 3, 4, 5, 6];

function Competencias() {
  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.container}>
        <header className={styles.title}>
          <h2>Nossos Trabalhos</h2>
          <p>Confira alguns projetos realizados</p>
        </header>

        <div className={styles.grid}>
          {items.map((item) => (
            <article key={item} className={styles.card}>
              <img src={portfolioIcon} alt="" />
              <span>Adicionar foto</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Competencias;
