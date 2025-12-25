"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

import { Header } from "../Header";
import { useScreenWidth } from "@/Hook/hook";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import styles from "./styles.module.css";

export function Hero() {
  const [showLogo, setShowLogo] = useState(false);

  // 🔹 Hook de animação (scroll reveal)
  const { ref, isVisible } = useScreenWidth(0);

  // 🔹 Controle da logo até 1050px
  useEffect(() => {
    const checkWidth = () => {
      setShowLogo(window.innerWidth <= 1050);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  // 🔹 Scroll suave para seção
  const scrollToSection = useCallback(
    (sectionId: string, offset: number = -120) => {
      const element = document.getElementById(sectionId);

      if (element) {
        const topPos =
          element.getBoundingClientRect().top + window.pageYOffset + offset;

        window.scrollTo({
          top: topPos,
          behavior: "smooth",
        });
      }
    },
    []
  );

  return (
    <main
      ref={ref}
      className={`reveal from-bottom ${isVisible ? "show" : ""} ${
        styles.container
      }`}
    >
      <Header />

      {/* ✅ Logo só aparece ATÉ 1050px */}
      {showLogo && (
        <div className={styles.containerLogo}>
          <Image
            className={styles.logo}
            src={logoSaintAngels}
            alt="image-logo"
            priority
          />
        </div>
      )}

      <section className={styles.content}>
        <div className={styles.feature}></div>

        <div className={styles.mainMessage}>
          <h1>Desenvolvimento de Software</h1>
        </div>

        <div className={styles.subMessage}>
          <h2 className={styles.subTitle}>
            ESCREVENDO O <span className={styles.future}>FUTURO</span> A <br />
          </h2>
          <h2>CADA LINHA</h2>
        </div>

        <div className={styles.containerButton}>
          <button
            className={styles.button}
            onClick={() => scrollToSection("contato")}
          >
            Fale conosco
          </button>
        </div>
      </section>
    </main>
  );
}
