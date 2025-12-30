"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "react-feather";
import styles from "./styles.module.css";

const SECTIONS = [
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "servicos", label: "Serviços" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "contato", label: "Contato" },
  { id: "colaboradores", label: "Colaboradores" },
];

export function HeaderMobile() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menuRef = useRef<HTMLDivElement | null>(null);

  /* ================= SCROLL PARA SEÇÃO ================= */
  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    setActiveSection(sectionId);

    const offset = -120;
    const topPos =
      element.getBoundingClientRect().top + window.pageYOffset + offset;

    window.scrollTo({
      top: topPos,
      behavior: "smooth",
    });

    setMenuOpen(false);
  }, []);

  /* ================= FECHAR AO CLICAR FORA ================= */
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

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
    <>
      {!menuOpen && (
        <button className={styles.menuButton} onClick={() => setMenuOpen(true)}>
          <Menu size={28} />
        </button>
      )}

      {menuOpen && (
        <div className={styles.mobileMenu} ref={menuRef}>
          {SECTIONS.map((s) => (
            <div
              key={s.id}
              className={`${styles.mobileItem} ${
                activeSection === s.id ? styles.activeMobile : ""
              }`}
              onClick={() => scrollToSection(s.id)}
            >
              {s.label}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
