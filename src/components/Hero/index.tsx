import { useCallback } from "react";
import { Header } from "../Header";

import styles from "./styles.module.css";

export function Hero() {
  const scrollToSection = useCallback(
    (sectionId: string, offset: number = -120) => {
      const element = document.getElementById(sectionId);
      if (element) {
        const topPos =
          element.getBoundingClientRect().top + window.pageYOffset + offset;
        window.scrollTo({
          top: topPos,
          behavior: "smooth",
        });
      }
    },
    []
  );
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
        <button
          className={styles.button}
          onClick={() => scrollToSection("contato")}
        >
          Fale conosco
        </button>
      </section>
    </div>
  );
}
