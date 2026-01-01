"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { ExperienceContainer } from "../ExperienceContainer";
import { ExperiencesSectionProps } from "./types";

export default function ExperiencesSection({
  experiences,
  themeColors,
}: ExperiencesSectionProps & { themeColors?: any }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main
      className={styles.container}
      style={{
        backgroundColor: themeColors?.color3 || "#0F1A27",
      }}
    >
      <div
        className={styles.componente}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateY(0)" : "translateY(80px)",
          transition: "opacity 0.9s ease, transform 0.9s ease",
        }}
      >
        <div
          className={styles.containerTitle}
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0)" : "translateY(60px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <h1
            className={styles.title}
            style={{
              color: themeColors?.color8 || "#F6F6F6",
            }}
          >
            Experiências
          </h1>
        </div>

        <section className={styles.component}>
          <section
            className={styles.content}
            style={{
              opacity: animate ? 1 : 0,
              transform: animate ? "translateY(0)" : "translateY(100px)",
              transition: "opacity 1s ease, transform 1s ease",
            }}
          >
            {experiences.map((experience, index) => (
              <ExperienceContainer
                key={`${experience.company}-${index}`}
                experience={experience}
                isLast={index === experiences.length - 1}
                themeColors={themeColors}
              />
            ))}
          </section>
        </section>
      </div>
    </main>
  );
}
