"use client";

import styles from "./styles.module.css";

import skillIcon from "@/../public/javaScript.svg";
import CardMySkills from "../CardMySkills";

export default function MySkills() {
  const skills = Array.from({ length: 10 });

  return (
    <section className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Minhas Skills</h1>
      </div>

      <div className={styles.component}>
        <div className={styles.content}>
          {skills.map((_, index) => (
            <CardMySkills key={index} image={skillIcon} alt="JavaScript" />
          ))}
        </div>
      </div>
    </section>
  );
}
