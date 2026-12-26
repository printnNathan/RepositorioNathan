import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import logoMax from '../../assets/Imagens/Logo/Logo_max.jpeg';

const links = [
  { href: '#home', label: 'Inicio' },
  { href: '#about', label: 'Sobre' },
  { href: '#services', label: 'Servicos' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#projetos-selecionados', label: 'Projetos' },
  { href: '#location', label: 'Localizacao' }
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <img src={logoMax} alt="Logo Max Portoes" className={styles.logoImage} />
          <span>Max Portoes</span>
        </a>

        <button
          className={styles.menuToggle}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`${styles.menu} ${menuOpen ? styles.active : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
