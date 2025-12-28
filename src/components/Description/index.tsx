"use client";

import styles from "./stylers.module.css";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadStarsPreset } from "@tsparticles/preset-stars";

export default function Description() {
  const [init, setInit] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadStarsPreset(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  useEffect(() => {
    if (!init) return;
    const timer = setTimeout(() => {
      setShow(true);
    }, 100);
    return () => clearTimeout(timer);
  }, [init]);

  const particlesOptions = useMemo(
    () => ({
      preset: "stars",
      background: {
        color: {
          value: "transparent",
        },
      },
      particles: {
        number: {
          value: 80,
        },
        opacity: {
          value: 0.4,
        },
        move: {
          speed: 1,
        },
        color: {
          value: "#ffffff",
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: true,
            mode: "repulse",
          },
          onClick: {
            enable: true,
            mode: "push",
          },
        },
      },
      retina_detect: true,
    }),
    []
  );

  if (!init) {
    return <main className={styles.container} />;
  }

  return (
    <main className={styles.container}>
      <Particles
        id="tsparticles"
        options={particlesOptions}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
        }}
      />

      <section
        className={styles.content}
        style={{
          position: "relative",
          zIndex: 2,
          opacity: show ? 1 : 0,
          transform: show ? "translateY(0)" : "translateY(-40px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}
      >
        <div className={styles.containerTitle}>
          <h1 className={styles.title}>Sávio Anjos</h1>
        </div>

        <div className={styles.subTitleContainer}>
          <h2 className={styles.subTitle}>Desenvolvedor Full-Stack</h2>
        </div>

        <div className={styles.containerText}>
          <p className={styles.text}>
            Olá, sou Sávio, Desenvolvedor Full Stack apaixonado por tecnologia e
            inovação. A programação é mais do que um trabalho para mim — é a
            forma como transformo ideias em realidade,{" "}
            <span className={styles.differential}>
              escrevendo o futuro a cada linha.
            </span>
          </p>
        </div>

        <div className={styles.containerButtons}>
          <button className={styles.buttonProjects}>Ver Projetos</button>
          <button className={styles.buttonDownload}>Baixar CV</button>
        </div>
      </section>
    </main>
  );
}
