import styles from "./page.module.css";
import Header from "@/components/header";

export default function Home() {
  return (
    <div className={styles.container}>
      <Header />
      <section className={styles.content}>
        <div className={styles.feature}></div>
        <div className={styles.mainMessage}>
          <h1>Desenvolvimento de Software</h1>
        </div>
        <div className={styles.subMessage}>
          <h2 className={styles.subTitle}>
            ESCREVENDO O <span className={styles.future}>FUTURO</span> A <br />{" "}
          </h2>
          <h2>CADA LINHA</h2>
        </div>
        <button className={styles.button}>Fale conosco</button>
      </section>
    </div>
  );
}
