import styles from './Sobre.module.css';

function Sobre() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <header className={styles.title}>
          <h2>Sobre Nos</h2>
          <p>Excelencia em serralheria</p>
        </header>

        <div className={styles.content}>
          <p>
            A Max Portoes Automaticos e especializada em solucoes completas de
            serralheria para residencias e empresas em Cajamar e regiao.
          </p>
          <p>
            Trabalhamos com materiais de primeira linha e equipe qualificada,
            garantindo seguranca, durabilidade e design em cada projeto.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
