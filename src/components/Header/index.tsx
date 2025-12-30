"use client";

import styles from "./styles.module.css";
import { useCallback, useEffect, useState } from "react";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import Image from "next/image";
import { useRouter } from "next/navigation";

const SECTIONS = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "servicos", label: "Serviços" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "contato", label: "Contato" },
  { id: "colaboradores", label: "Colaboradores" },
];

export function Header() {
  const router = useRouter();

  const [isDesktop, setIsDesktop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  /* ================= RESPONSIVO ================= */
  useEffect(() => {
    const checkWidth = () => {
      const desktop = window.innerWidth >= 1050;
      setIsDesktop(desktop);
      if (desktop) setMenuOpen(false);
    };

    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  /* ================= SCROLL PARA SEÇÃO ================= */
  const scrollToSection = useCallback(
    (sectionId: string, offset: number = -120) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      setActiveSection(sectionId);

      const topPos =
        element.getBoundingClientRect().top + window.pageYOffset + offset;

      window.scrollTo({
        top: topPos,
        behavior: "smooth",
      });

      setMenuOpen(false);
    },
    []
  );

  /* ================= SCROLL SPY ================= */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      }
    );

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      {isDesktop && (
        <nav className={styles.content}>
          {SECTIONS.slice(0, 3).map((s) => (
            <div key={s.id} className={styles.group}>
              <div
                className={`${styles.navItem} ${
                  activeSection === s.id ? styles.active : ""
                }`}
                onClick={() => scrollToSection(s.id)}
              >
                <p>{s.label}</p>
              </div>
              <div className={styles.bluePoint} />
            </div>
          ))}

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

          {SECTIONS.slice(3).map((s, i) => (
            <div key={s.id} className={styles.group}>
              <div
                className={`${styles.navItem} ${
                  activeSection === s.id ? styles.active : ""
                }`}
                onClick={() => scrollToSection(s.id)}
              >
                <p>{s.label}</p>
              </div>
              {i < SECTIONS.slice(3).length - 0 && (
                <div className={styles.bluePoint} />
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
