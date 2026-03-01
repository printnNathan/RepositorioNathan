import styles from './Habilidades.module.css';
import portaoIcon from '../../assets/icons/backend_icon.svg';
import gradeIcon from '../../assets/icons/segurancaIcon.png';
import escadaIcon from '../../assets/icons/development.png';
import corrimaoIcon from '../../assets/icons/ferramentas_icon.png';

const services = [
  {
    title: 'Portoes Automaticos',
    text: 'Instalacao e manutencao para residencias e empresas.',
    icon: portaoIcon
  },
  {
    title: 'Grades de Ferro',
    text: 'Protecao para janelas, portas e fachadas com acabamento de qualidade.',
    icon: gradeIcon
  },
  {
    title: 'Escadas Metalicas',
    text: 'Projetos sob medida com estrutura resistente e visual moderno.',
    icon: escadaIcon
  },
  {
    title: 'Corrimao',
    text: 'Fabricacao em ferro e inox para escadas e rampas.',
    icon: corrimaoIcon
  }
];

function Habilidades() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <header className={styles.title}>
          <h2>Nossos Servicos</h2>
          <p>Solucoes completas em serralheria</p>
        </header>

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.title} className={styles.card}>
              <div className={styles.iconWrap}>
                <img src={service.icon} alt={service.title} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Habilidades;
