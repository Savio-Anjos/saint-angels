import styles from "./styles.module.css";

export function Collaborators() {
  return (
    <div className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Colaboradores</h1>
      </div>

      <div className={styles.content}>
        <section className={styles.card}>
          <div className={styles.circle}></div>
          <div className={styles["card-content"]}>
            <h2>Sávio Anjos</h2>
            <h3 className={styles.subTitle}>Desenvolvedor full-stack</h3>
            <div className={styles.containerText}>
              <p className={styles.text}>
                Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por
                tecnologia e inovação. A programação é mais do que um trabalho
                para mim — é a forma como transformo ideias em realidade, linha
                por linha.
              </p>
            </div>
            <div className={styles.containerAdd}>
              <a href="#" className={styles.add}>
                Saiba mais
              </a>
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <div className={styles.circle}></div>
          <div className={styles["card-content"]}>
            <h2>Mônica Anjos</h2>
            <h3 className={styles.subTitle}>UI/UX Designer</h3>
            <div className={styles.containerText}>
              <p className={styles.text}>
                Olá, sou Mônica, Designer UI/UX apaixonada por criar
                experiências digitais intuitivas e impactantes! transformo
                ideias complexas em soluções visuais simples e funcionais.
              </p>
            </div>
            <div className={styles.containerAdd}>
              <a href="#" className={styles.add}>
                Saiba mais
              </a>
            </div>
          </div>
        </section>

        <section className={styles.card}>
          <div className={styles.circle}></div>
          <div className={styles["card-content"]}>
            <h2 className={styles.h2}>Eduardo Anjos</h2>
            <h3 className={styles.subTitle}>Desenvolvedor Front-end</h3>
            <div className={styles.containerText}>
              <p className={styles.text}>
                Olá, sou Eduardo Cauã, Desenvolvedor Front-end apaixonado por
                criar interfaces digitais incríveis e responsivas. Para mim, o
                front-end é onde a tecnologia ganha vida.
              </p>
            </div>
            <div className={styles.containerAdd}>
              <a href="#" className={styles.add}>
                Saiba mais
              </a>
            </div>
          </div>
        </section>
      </div>

      <div className={styles.containerDoubt}>
        <h3 className={styles.doubt}>Quer trabalhar conosco?</h3>
        <input type="text" className={styles.doubtInput} />
      </div>
    </div>
  );
}
