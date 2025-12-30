"use client";

import { ReactNode, useEffect, useState, useRef, useCallback } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

import logoSaintAngels from "@/../public/logo-saintangels.svg";

import {
  Instagram,
  Linkedin,
  GitHub,
  Code,
  User,
  FileText,
  Map,
  Menu,
  BookOpen,
  CheckSquare,
  X,
  Home,
} from "react-feather";

import { PortfolioProfile } from "@/data/portfolios/types";

interface SideBarProps {
  children: ReactNode;
  portfolio: PortfolioProfile;
}

const SECTIONS = [
  "description",
  "myskills",
  "experiences",
  "portfolio",
  "training",
  "certified",
  "contact",
];

const socialIcons = {
  instagram: Instagram,
  linkedin: Linkedin,
  github: GitHub,
};

export default function SideBar({ children, portfolio }: SideBarProps) {
  const router = useRouter();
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

  const scrollToSection = useCallback(
    (id: string, offset: number = -120) => {
      const section = document.getElementById(id);
      if (!section) return;

      const topPos =
        section.getBoundingClientRect().top + window.pageYOffset + offset;

      window.scrollTo({
        top: topPos,
        behavior: "smooth",
      });

      setActiveSection(id);
      if (isMobile) setIsOpen(false);
    },
    [isMobile]
  );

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

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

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
                  src={portfolio.personal.image}
                  alt={portfolio.personal.name}
                  className={styles.perfilImagem}
                  width={160}
                  height={160}
                  priority
                />
              </div>
            </div>

            <div className={styles.containerTitle}>
              <h2 className={styles.title}>{portfolio.personal.name}</h2>
            </div>

            <div className={styles.containerSocialMedia}>
              {portfolio.socialLinks.map((social) => {
                const Icon =
                  socialIcons[social.type as keyof typeof socialIcons];

                if (!Icon) return null;

                return (
                  <a
                    key={social.type}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialMedia}
                  >
                    <Icon />
                  </a>
                );
              })}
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

              <section
                className={styles.containerLogo}
                onClick={() => router.push("/")}
                style={{ cursor: "pointer" }}
              >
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
