import { selectedProjects } from '../../data/selectedProjects';
import styles from './ProjetosSelecionados.module.css';

function ProjetosSelecionados() {
  const isSingle = selectedProjects.length === 1;

  return (
    <section
      className={styles.selectedProjects}
      id="projetos-selecionados"
      aria-labelledby="projetos-selecionados-title"
    >
      <div className={styles.container}>
        <header className={styles.title}>
          <h2 id="projetos-selecionados-title">Projetos Selecionados</h2>
          <p>Destaques desenvolvidos e publicados no GitHub</p>
        </header>

        <div className={`${styles.grid} ${isSingle ? styles.single : ''}`}>
          {selectedProjects.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.previewWrap}>
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={styles.previewImage}
                  loading="lazy"
                />
              </div>

              <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3>{project.title}</h3>
                <p className={styles.summary}>{project.summary}</p>

                {project.highlights?.length > 0 && (
                  <ul className={styles.highlights}>
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <ul className={styles.techList} aria-label="Tecnologias utilizadas">
                  {project.techStack.map((tech) => (
                    <li key={tech} className={styles.techBadge}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.githubLink}
                  >
                    Ver no GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjetosSelecionados;
