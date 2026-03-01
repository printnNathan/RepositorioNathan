import styles from './Competencias.module.css';
import portao1 from '../../assets/Imagens/Portao/portao_1.jpeg';
import portao2 from '../../assets/Imagens/Portao/portao_2.jpeg';
import portao3 from '../../assets/Imagens/Portao/portao_3.jpeg';
import portao4 from '../../assets/Imagens/Portao/portao_4.jpeg';
import grade from '../../assets/Imagens/Grade/grade.jpeg';
import corrimao from '../../assets/Imagens/Corrimao/corrimao_2.jpeg';

const items = [
  { image: portao1, label: 'Portao automatico' },
  { image: portao2, label: 'Projeto residencial' },
  { image: portao3, label: 'Portao deslizante' },
  { image: portao4, label: 'Acabamento metalico' },
  { image: grade, label: 'Grade de protecao' },
  { image: corrimao, label: 'Corrimao sob medida' }
];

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
            <article key={item.label} className={styles.card}>
              <img src={item.image} alt={item.label} />
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Competencias;
