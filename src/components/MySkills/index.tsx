import styles from "./styles.module.css";

import fotoSavio from "@/../public/javaScript.svg";

import Image from "next/image";

export default function MySkills() {
  return (
    <main className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Minhas Skills</h1>
      </div>

      <div className={styles.component}>
        <section className={styles.content}>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>

          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.Skill}>
            <Image
              src={fotoSavio}
              alt="Sávio Anjos"
              className={styles.image}
              priority
            />
          </div>
        </section>
      </div>
    </main>
  );
}
