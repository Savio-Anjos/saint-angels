import styles from "./styles.module.css";

export default function AboutMe() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <div>
          <h1>Sávio Anjos</h1>
        </div>

        <div>
          <h2>desenvolvedor Full-Stack</h2>
        </div>

        <p>
          Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por tecnologia e
          inovação. A programação é mais do que um trabalho para mim — é a forma
          como transformo ideias em realidade, Escrevendo o futuro a cada linha.
        </p>

        <div>
          <div>
            <button>Ver Projetos</button>
          </div>

          <div>
            <button>Baixar CV</button>
          </div>
        </div>
      </section>
    </main>
  );
}
