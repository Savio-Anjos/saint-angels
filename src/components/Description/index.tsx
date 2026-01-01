"use client";

import styles from "./stylers.module.css";
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadStarsPreset } from "@tsparticles/preset-stars";

import { DescriptionProps } from "./types";

export default function Description({
  data,
  social,
  themeColors,
}: DescriptionProps) {
  const [init, setInit] = useState(false);
  const [show, setShow] = useState(false);
  const [projectsHover, setProjectsHover] = useState(false);
  const [downloadHover, setDownloadHover] = useState(false);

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
          value: themeColors?.color8 || "#ffffff",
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
    [themeColors]
  );

  const containerStyle = {
    backgroundColor: themeColors?.color3 || "#0f1a27",
  };

  if (!init) {
    return <main className={styles.container} style={containerStyle} />;
  }

  return (
    <main className={styles.container} style={containerStyle}>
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
          <h1
            className={styles.title}
            style={{ color: themeColors?.color8 || "#ffffff" }}
          >
            {data.name}
          </h1>
        </div>

        <div className={styles.subTitleContainer}>
          <h2
            className={styles.subTitle}
            style={{ color: themeColors?.color1 || "#27E7EC" }}
          >
            {data.role}
          </h2>
        </div>

        <div className={styles.containerText}>
          <p
            className={styles.text}
            style={{ color: themeColors?.color8 || "#ffffff" }}
          >
            {data.description}
            <span
              className={styles.differential}
              style={{ color: themeColors?.color1 || "#27E7EC" }}
            >
              {data.highlight}
            </span>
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

            onMouseEnter={() => setProjectsHover(true)}
            onMouseLeave={() => setProjectsHover(false)}
            style={{
              background: projectsHover
                ? `linear-gradient(to left, ${
                    themeColors?.color4 || "#19A4B7"
                  }, ${themeColors?.color1 || "#27E7EC"})`
                : `linear-gradient(to left, ${
                    themeColors?.color1 || "#27E7EC"
                  }, ${themeColors?.color4 || "#19A4B7"})`,
              color: themeColors?.color13 || "#1b334d",
              border: `1px solid ${themeColors?.color13 || "#1b334d"}`,
              transform: projectsHover ? "scale(1.1)" : "scale(1)",
              transition: "all 1s ease",
              textShadow: "1px 1px 2px rgba(0, 0, 0, 0.4)",
            }}
          >
            Ver Projetos
          </button>
          <button
            className={styles.buttonDownload}
            onMouseEnter={() => setDownloadHover(true)}
            onMouseLeave={() => setDownloadHover(false)}
            style={{
              backgroundColor: downloadHover
                ? themeColors?.color13 || "#1b334d"
                : themeColors?.color3 || "#0f1a27",
              color: themeColors?.color7 || "#cfd0d0",
              border: `1px solid ${themeColors?.color2 || "#7072a2"}`,
              transform: downloadHover ? "scale(1.1)" : "scale(1)",
              transition: "all 1s ease",
            }}
          >
            Baixar CV
          </button>

        </div>
      </section>
    </main>
  );
}
