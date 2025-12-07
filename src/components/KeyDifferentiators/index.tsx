import styles from "./styles.module.css";
import { Zap, DollarSign, Edit } from "react-feather";

export default function KeyDifferentiators() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>
        Porque escolher a
        <span className={styles.colorTitle}> Saint Angels?</span>
      </h1>
      <section className={styles.content}>
        <div className={styles.feature}>
          <div className={styles.iconContainer}>
            <Zap className={styles.icon} />
          </div>
          <h2 className={styles.subTitle}>Ágil</h2>
        </div>

        <div className={styles.feature}>
          <div className={styles.iconContainer}>
            <DollarSign className={styles.icon} />
          </div>
          <h2 className={styles.subTitle}>Acessível</h2>
        </div>

        <div className={styles.feature}>
          <div className={styles.iconContainer}>
            <Edit className={styles.icon} />
          </div>
          <h2 className={styles.subTitle}>Detalhista</h2>
        </div>

        <div className={styles.description}>
          <p>Desenvolvimento ágil com entrega em tempo recorde</p>
        </div>

        <div className={styles.description}>
          <p>Preços justos para todas as necessidades</p>
        </div>

        <div className={styles.description}>
          <p>Desenvolvimento ágil com entrega em tempo recorde</p>
        </div>
      </section>
    </main>
  );
}
