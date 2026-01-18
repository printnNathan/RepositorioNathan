import React from 'react';
import styles from "./Article.module.css"
import logo from "../../assets/icons/programming.svg"

function Article() {
  return (
    <div className={styles.Article}>
      <img src={logo} className={styles.img} />

      <span className={styles.nome}>Nathan Ferreira Dos Santos Nunes</span>

      <span className={styles.profissao}>Desenvolvedor BackEnd</span>

      <span className={styles.tecnologias}>Especialista em C#, .NET E SQL Server</span>

      <div className={styles.buttons}>
        <button className={styles.button1}><span>Entre em Contato</span></button>
        <button className={styles.button2}><span>Entre em Contato</span></button>
      </div>
    </div>
  );
}

export default Article;