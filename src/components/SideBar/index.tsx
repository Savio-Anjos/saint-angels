"use client";

import { ReactNode, useEffect, useState, useRef } from "react";
import styles from "./styles.module.css";
import Image from "next/image";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import fotoSavio from "@/../public/ProfileImages/savio-anjos.jpeg";

import {
  Instagram,
  Linkedin,
  GitHub,
  Home,
  Code,
  User,
  FileText,
  Map,
  Menu,
  BookOpen,
  CheckSquare,
  X,
} from "react-feather";

interface SideBarProps {
  children: ReactNode;
}

export default function SideBar({ children }: SideBarProps) {
  const [activeSection, setActiveSection] = useState("description");
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 900;
      setIsMobile(mobile);
      if (!mobile) setIsOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobile &&
        isOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobile, isOpen]);

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      if (isMobile) setIsOpen(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      {isMobile && (
        <button
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={styles.closed} />
          ) : (
            <Menu className={styles.menu} />
          )}
        </button>
      )}

      <aside
        ref={sidebarRef}
        className={`${styles.container} ${isOpen ? styles.open : ""}`}
      >
        <section className={styles.content}>
          <section className={styles.component}>
            <div className={styles.containerPerfil}>
              <div className={styles.perfil}>
                <Image
                  src={fotoSavio}
                  alt="Sávio Anjos"
                  className={styles.perfilImagem}
                  priority
                />
              </div>
            </div>

            <div className={styles.containerTitle}>
              <h2 className={styles.title}>Sávio Anjos</h2>
            </div>

            <div className={styles.containerSocialMedia}>
              <div className={styles.socialMedia}>
                <Instagram />
              </div>
              <div className={styles.socialMedia}>
                <Linkedin />
              </div>
              <div className={styles.socialMedia}>
                <GitHub />
              </div>
            </div>

            <div className={styles.containerOptions}>
              <div
                className={activeSection === "description" ? styles.active : ""}
                onClick={() => scrollToSection("description")}
              >
                <Home className={styles.icon} />
                <p className={styles.description}>Sobre mim</p>
              </div>

              <div
                className={activeSection === "myskills" ? styles.active : ""}
                onClick={() => scrollToSection("myskills")}
              >
                <Code className={styles.icon} />
                <p className={styles.description}>Skills</p>
              </div>

              <div
                className={activeSection === "experiences" ? styles.active : ""}
                onClick={() => scrollToSection("experiences")}
              >
                <FileText className={styles.icon} />
                <p className={styles.description}>Experiências</p>
              </div>

              <div
                className={activeSection === "portfolio" ? styles.active : ""}
                onClick={() => scrollToSection("portfolio")}
              >
                <Map className={styles.icon} />
                <p className={styles.description}>Projetos</p>
              </div>

              <div
                className={activeSection === "training" ? styles.active : ""}
                onClick={() => scrollToSection("training")}
              >
                <BookOpen className={styles.icon} />
                <p className={styles.description}>Formações</p>
              </div>

              <div
                className={activeSection === "certified" ? styles.active : ""}
                onClick={() => scrollToSection("certified")}
              >
                <CheckSquare className={styles.icon} />
                <p className={styles.description}>Certificados</p>
              </div>

              <div
                className={activeSection === "contact" ? styles.active : ""}
                onClick={() => scrollToSection("contact")}
              >
                <User className={styles.icon} />
                <p className={styles.description}>Contato</p>
              </div>

              <section className={styles.containerLogo}>
                <Image
                  src={logoSaintAngels}
                  alt="logo"
                  className={styles.logo}
                />
              </section>
            </div>
          </section>
        </section>
      </aside>

      <main className={styles.page}>{children}</main>
    </div>
  );
}
