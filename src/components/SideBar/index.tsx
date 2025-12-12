"use client";

import { ReactNode, useEffect, useState } from "react";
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
  BookOpen,
  CheckSquare,
} from "react-feather";

interface SideBarProps {
  children: ReactNode;
}

export default function SideBar({ children }: SideBarProps) {
  const [activeSection, setActiveSection] = useState<string>("description");

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const sections = [
      "description",
      "myskills",
      "experiences",
      "portfolio",
      "training",
      "certified",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.45,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <main className={styles.container}>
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
                <Instagram className={styles.social} />
              </div>

              <div className={styles.socialMedia}>
                <Linkedin className={styles.social} />
              </div>

              <div className={styles.socialMedia}>
                <GitHub className={styles.social} />
              </div>
            </div>

            <div className={styles.containerOptions}>
              <div
                className={`${styles.containerIcons} ${
                  activeSection === "description" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("description")}
              >
                <Home className={styles.icon} />
                <p className={styles.description}>Sobre mim</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "myskills" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("myskills")}
              >
                <Code className={styles.icon} />
                <p className={styles.description}>Skills</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "experiences" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("experiences")}
              >
                <FileText className={styles.icon} />
                <p className={styles.description}>Experiências</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "portfolio" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("portfolio")}
              >
                <Map className={styles.icon} />
                <p className={styles.description}>Projetos realizados</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "training" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("training")}
              >
                <BookOpen className={styles.icon} />
                <p className={styles.description}>Formações</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "certified" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("certified")}
              >
                <CheckSquare className={styles.icon} />
                <p className={styles.description}>Certificados</p>
              </div>

              <div
                className={`${styles.containerIcons} ${
                  activeSection === "contact" ? styles.active : ""
                }`}
                onClick={() => scrollToSection("contact")}
              >
                <User className={styles.icon} />
                <p className={styles.description}>Contato</p>
              </div>

              <section className={styles.containerLogo}>
                <Image
                  className={styles.logo}
                  src={logoSaintAngels}
                  alt="image-logo"
                  priority
                />
              </section>
            </div>
          </section>
        </section>
      </main>

      <div
        style={{
          marginLeft: "25rem",
          width: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}
