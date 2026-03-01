import styles from './Localizacao.module.css';

function Localizacao() {
  return (
    <section className={styles.location} id="location">
      <div className={styles.container}>
        <header className={styles.title}>
          <h2>Nossa Localizacao</h2>
          <p>Visite-nos ou entre em contato</p>
        </header>

        <div className={styles.content}>
          <article className={styles.info}>
            <h3>Informacoes de Contato</h3>
            <p>
              <strong>Endereco:</strong> Av. Ten. Marques, 20 - Panorama,
              Cajamar - SP, 07792-820
            </p>
            <p>
              <strong>WhatsApp:</strong>{' '}
              <a href="https://wa.me/5511913686502" target="_blank" rel="noreferrer">
                (11) 91368-6502
              </a>
            </p>
            <p>
              <strong>Horario:</strong> Segunda a Sexta 08h as 18h | Sabado 08h as
              13h
            </p>
          </article>

          <div className={styles.mapWrap}>
            <iframe
              title="Mapa da empresa"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3661.5834967891877!2d-46.87869932402772!3d-23.379468578959285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94cf04b4e1ef2d7b%3A0x8a3c1c3d4f5e6b7c!2sAv.%20Ten.%20Marques%2C%2020%20-%20Panorama%2C%20Cajamar%20-%20SP%2C%2007792-820!5e0!3m2!1spt-BR!2sbr!4v1709230000000!5m2!1spt-BR!2sbr"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Localizacao;
