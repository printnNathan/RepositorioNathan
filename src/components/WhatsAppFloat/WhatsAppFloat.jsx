import styles from './WhatsAppFloat.module.css';

function WhatsAppFloat() {
  return (
    <a
      className={styles.floatButton}
      href="https://wa.me/5511913686502?text=Ola!%20Gostaria%20de%20solicitar%20um%20orcamento."
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp"
    >
      WA
    </a>
  );
}

export default WhatsAppFloat;
