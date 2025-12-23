import styles from "./styles.module.css";

export function WhoAre() {
  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h2>
          Quem somos <span>?</span>
        </h2>
        <p className={styles.description}>
          <span className={styles.name}>Saint Angels</span> é uma empresa
          inovadora no desenvolvimento de software, dedicada a transformar
          ideias em soluções tecnológicas que impulsionam o futuro. Com foco na
          excelência, criamos projetos personalizados que atendem às
          necessidades de nossos clientes, combinando criatividade, segurança e
          alta performance.
        </p>
      </div>
    </div>
  );
}
