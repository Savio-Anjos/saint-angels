import styles from "./styles.module.css";
import { ChevronDown } from "react-feather";

export function WorkWithUs() {
  return (
    <main className={styles.container}>
      <section className={styles.content}>
        <section className={styles.cardOption}>
          <div className={styles.containerTitleOpition}>
            <h1 className={styles.titleOpition}>Nossas stacks</h1>
          </div>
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
          <div className={styles.containerTitleList}>
            <h1 className={styles.titleList}>Trabalhe conosco</h1>
          </div>
          <div className={styles.containerList}>
            <input type="text" className={styles.list} placeholder="Nome" />
            <input
              type="email"
              name=""
              id=""
              className={styles.list}
              placeholder="Email"
            />
            <input
              type="text"
              name=""
              id=""
              className={styles.list}
              placeholder="Cargo desejado"
            />
            <input
              type="text"
              className={styles.list}
              placeholder=" Linkedin"
            />
            <input
              type="url"
              name=""
              id=""
              className={styles.list}
              placeholder="Link do portfólio/Github"
            />
            <input
              type="text"
              name=""
              id=""
              className={styles.list}
              placeholder="Currículo"
            />
            <input
              type="text"
              className={`${styles.list} ${styles.inputText}`}
              placeholder="Resumo das qualificações"
            />
          </div>
          <button className={styles.button}>Enviar</button>
        </section>
      </section>
    </main>
  );
}
