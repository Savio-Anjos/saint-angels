"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";

import skillIcon from "@/../public/javaScript.svg";
import CardMySkills from "../CardMySkills";

export default function MySkills() {
  const skills = Array.from({ length: 10 });
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className={styles.container}>
      <div
        className={styles.containerTitle}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateY(0)" : "translateY(60px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <h1 className={styles.title}>Minhas Skills</h1>
      </div>

      <div
        className={styles.component}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateY(0)" : "translateY(80px)",
          transition: "opacity 0.9s ease, transform 0.9s ease",
        }}
      >
        <div className={styles.content}>
          {skills.map((_, index) => (
            <CardMySkills key={index} image={skillIcon} alt="JavaScript" />
          ))}
        </div>
      </div>
    </section>
  );
}
