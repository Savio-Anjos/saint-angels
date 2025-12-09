"use client"; // Necessário para Next.js App Router

import styles from "./stylers.module.css";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadStarsPreset } from "@tsparticles/preset-stars";
export default function Description() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadStarsPreset(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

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
      <div className={styles.particlesContainer}>
        <Particles
          id="tsparticles"
          options={particlesOptions}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: 1,
          }}
        />
      </div>

      <section className={styles.content}>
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
              Escrevendo o futuro a cada linha.
            </span>
          </p>
        </div>

        <div className={styles.containerButtons}>
          <div className={styles.containerButtonProjects}>
            <button className={styles.buttonProjects}>Ver Projetos</button>
          </div>

          <div className={styles.containerButtondownload}>
            <button className={styles.buttonDownload}>Baixar CV</button>
          </div>
        </div>
      </section>
    </main>
  );
}
