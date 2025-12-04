import styles from "./styles.module.css";

import { ChevronDown } from "react-feather";

export function WorkWithUs() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <section className={styles.cardOption}>
          <h1>Nossas stacks</h1>

          <div className={styles.containerOpition}>
            <div className={`${styles.opition} ${styles.containerDesign}`}>
              <h2 className={styles.design}>Design</h2>
              <ChevronDown className={styles.chevron} />
            </div>
            <div className={`${styles.opition} ${styles.containerFront}`}>
              <h2 className={styles.front}>Front - end</h2>
              <ChevronDown className={styles.chevron} />
            </div>
            <div className={`${styles.opition} ${styles.containerBack}`}>
              <h2 className={styles.back}>Back - end</h2>
              <ChevronDown className={styles.chevron} />
            </div>
          </div>
        </section>

        <section className={styles.cardList}>
          <h1>Trabalhe conosco</h1>

          <div>
            <input type="text" />
            <input type="email" name="" id="" />
            <input type="text" name="" id="" />
            <input type="text" />
            <input type="url" name="" id="" />
            <input type="text" name="" id="" />
          </div>
          <button>Enviar</button>
        </section>
      </section>
    </main>
  );
}
