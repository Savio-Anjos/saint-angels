"use client";

import styles from "./styles.module.css";
import { useCallback, useEffect, useState } from "react";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function Header() {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      setIsVisible(window.innerWidth >= 1050);
    };

    checkWidth(); // verifica ao carregar
    window.addEventListener("resize", checkWidth);

    return () => window.removeEventListener("resize", checkWidth);
  }, []);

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

  // 🚫 Não renderiza abaixo de 1050px
  if (!isVisible) return null;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <nav className={styles.content}>
          <div
            className={styles.navItem}
            onClick={() => scrollToSection("sobre")}
          >
            <p>Sobre</p>
          </div>

          <div className={styles.bluePoint}></div>

          <div
            className={styles.navItem}
            onClick={() => scrollToSection("projetos")}
          >
            <p>Projetos</p>
          </div>

          <div className={styles.bluePoint}></div>

          <div
            className={styles.navItem}
            onClick={() => scrollToSection("servicos")}
          >
            <p>Serviços</p>
          </div>

          <div
            className={styles.containerLogo}
            onClick={() => router.push("/")}
          >
            <Image
              className={styles.logo}
              src={logoSaintAngels}
              alt="image-logo"
              priority
            />
            <p className={styles.saintAngels}>SAINT ANGELS</p>
          </div>

          <div
            className={styles.navItem}
            onClick={() => scrollToSection("tecnologias")}
          >
            <p>Tecnologias</p>
          </div>

          <div className={styles.bluePoint}></div>

          <div
            className={styles.navItem}
            onClick={() => scrollToSection("contato")}
          >
            <p>Contato</p>
          </div>

          <div className={styles.bluePoint}></div>

          <div
            className={styles.navItem}
            onClick={() => scrollToSection("colaboradores")}
          >
            <p>Colaboradores</p>
          </div>
        </nav>
      </div>
    </div>
  );
}
