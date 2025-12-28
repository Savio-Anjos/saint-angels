"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";

import { ExperienceContainer } from "../ExperienceContainer";

export default function ExperiencesSection() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className={styles.container}>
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
          <h1 className={styles.title}>Experiências</h1>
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
            <ExperienceContainer
              list={{
                title: "Desenvolvedor Full-Stack",
                company: "Freelance",
                date: "jan de 2023 - ago de 2023 (8 meses)",
                description:
                  "Durante este período, atuei no desenvolvimento de projetos profissionais, colaborando tanto individualmente quanto em equipe.",
              }}
              card={{
                title: "Full-stack",
                technologies: ["ReactJS", "NodeJS", "Typescript"],
              }}
            />

            <ExperienceContainer
              list={{
                title: "Desenvolvedor Front-End",
                company: "H1 Software House",
                date: "ago de 2023 - dez de 2023 (5 meses)",
                description:
                  "Minha abordagem é centrada na construção de soluções que combinam estética e performance com padrões elevados de qualidade. Minha experiência inclui:",
              }}
              card={{
                title: "Front-End",
                technologies: ["Angular", "ReactJS", "Typescript"],
              }}
            />

            <ExperienceContainer
              list={{
                title: "Desenvolvedor Full-Stack",
                company: "Elasticmind",
                date: "abr de 2024 - mar de 2025 (1 ano)",
                description:
                  "Minha abordagem é centrada na construção de soluções que combinam estética e performance com padrões elevados de qualidade. Minha experiência inclui:",
              }}
              card={{
                title: "Full-stack",
                technologies: ["Angular", "ReactJS", "Typescript"],
              }}
              isLast
            />

            <ExperienceContainer
              list={{
                title: "Desenvolvedor Full-stack Pleno ",
                company: "Saludii",
                date: "mar de 2025 - jun de 2025 (4 meses)",
                description:
                  "Tenho atuado como Desenvolvedor Full-stack em projetos escaláveis utilizando o ecossistema RedwoodJS, com foco em performance, segurança e boa experiência do usuário.",
              }}
              card={{
                title: "Full-Stack Pleno",
                technologies: ["Angular", "ReactJS", "Typescript"],
              }}
              isLast
            />
          </section>
        </section>
      </div>
    </main>
  );
}
