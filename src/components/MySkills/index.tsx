"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";

import CardMySkills from "../CardMySkills";
import { MySkillsProps } from "./types";

export default function MySkills({ skills }: MySkillsProps) {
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
          {skills.map((skill) => (
            <CardMySkills
              key={skill.name}
              image={skill.icon}
              alt={skill.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
