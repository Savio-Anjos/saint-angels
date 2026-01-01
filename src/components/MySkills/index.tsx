"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";

import CardMySkills from "../CardMySkills";
import { MySkillsProps } from "./types";

export default function MySkills({ skills, themeColors }: MySkillsProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  const containerStyle = {
    backgroundColor: themeColors?.color15 || "#040C16",
  };

  const titleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  return (
    <section className={styles.container} style={containerStyle}>
      <div
        className={styles.containerTitle}
        style={{
          ...titleStyle,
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
              themeColors={themeColors}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
