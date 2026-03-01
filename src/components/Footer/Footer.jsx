import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <h3>Max Portoes Automaticos</h3>
        <p>Av. Ten. Marques, 20 - Panorama, Cajamar - SP</p>
        <p>WhatsApp: (11) 91368-6502</p>
        <hr />
        <small>&copy; 2026 Max Portoes Automaticos. Todos os direitos reservados.</small>
      </div>
    </footer>
  );
}

export default Footer;
