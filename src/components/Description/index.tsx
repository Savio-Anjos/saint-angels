"use client";

import styles from "./stylers.module.css";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadStarsPreset } from "@tsparticles/preset-stars";

import { DescriptionProps } from "./types";

export default function Description({ data, social }: DescriptionProps) {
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

  const handleScrollToProjects = () => {
    const section = document.getElementById("projects");
    section?.scrollIntoView({ behavior: "smooth" });
  };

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
          <h1 className={styles.title}>{data.name}</h1>
        </div>

        <div className={styles.subTitleContainer}>
          <h2 className={styles.subTitle}>{data.role}</h2>
        </div>

        <div className={styles.containerText}>
          <p className={styles.text}>
            {data.description}
            <span className={styles.differential}>{data.highlight}</span>
          </p>
        </div>

        <div className={styles.containerButtons}>
          <button
            className={styles.buttonProjects}
            onClick={handleScrollToProjects}
          >
            Ver Projetos
          </button>

          <a
            href="/curriculo-eduardo-caua.pdf"
            download
            className={styles.buttonDownload}
          >
            Baixar CV
          </a>
        </div>
      </section>
    </main>
  );
}
