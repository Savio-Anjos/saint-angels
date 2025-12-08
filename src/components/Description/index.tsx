import styles from "./stylers.module.css";

export default function Description() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <div className={styles.containerTitle}>
          <h1 className={styles.title}>Sávio Anjos</h1>
        </div>

        <div className={styles.subTitleContainer}>
          <h2 className={styles.subTitle}>Desenvolvedor Full-Stack</h2>
        </div>

        <div className={styles.containerText}>
          <p className={styles.text}>
            Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por tecnologia e
            inovação. A programação é mais do que um trabalho para mim — é a
            forma como transformo ideias em realidade,{" "}
            <span className={styles.differential}>
              Escrevendo o futuro a cada linha.
            </span>
          </p>
        </div>

        <div className={styles.containerButtons}>
          <div className={styles.containerButtonProjects}>
            <button className={styles.buttonProjects}>Ver Projetos</button>
          </div>

          <div className={styles.containerButtondownload}>
            <button className={styles.buttonDownload}>Baixar CV</button>
          </div>
        </div>
      </section>
    </main>
  );
}
