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
import { SideBarProps } from "./types";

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

export default function SideBar({
  children,
  portfolio,
  themeColors,
}: SideBarProps) {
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
          style={{ color: themeColors?.color8 || "#F6F6F6" }}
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
        style={{
          background: `linear-gradient(to left, ${
            themeColors?.color16 || "#07111B"
          } 65%, ${themeColors?.color14 || "#00142C59"} 100% )`,
        }}
      >
        <section className={styles.content}>
          <section className={styles.component}>
            <div className={styles.containerPerfil}>
              <div
                className={styles.perfil}
                style={{
                  border: `6px solid ${themeColors?.color1 || "#27E7EC"}`,
                }}
              >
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
                    style={{
                      backgroundColor: `${themeColors?.color2 || "#7072A2"}80`,
                    }}
                  >
                    <Icon style={{ color: themeColors?.color2 || "#7072A2" }} />
                  </a>
                );
              })}
            </div>
            <div className={styles.containerOptions}>
              <div
                className={activeSection === "description" ? styles.active : ""}
                onClick={() => scrollToSection("description")}
                style={
                  activeSection === "description"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <Home
                  className={styles.icon}
                  style={
                    activeSection === "description"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "description"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Sobre mim
                </p>
              </div>
              <div
                className={activeSection === "myskills" ? styles.active : ""}
                onClick={() => scrollToSection("myskills")}
                style={
                  activeSection === "myskills"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <Code
                  className={styles.icon}
                  style={
                    activeSection === "myskills"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "myskills"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Skills
                </p>
              </div>
              <div
                className={activeSection === "experiences" ? styles.active : ""}
                onClick={() => scrollToSection("experiences")}
                style={
                  activeSection === "experiences"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <FileText
                  className={styles.icon}
                  style={
                    activeSection === "experiences"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "experiences"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Experiências
                </p>
              </div>
              <div
                className={activeSection === "portfolio" ? styles.active : ""}
                onClick={() => scrollToSection("portfolio")}
                style={
                  activeSection === "portfolio"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <Map
                  className={styles.icon}
                  style={
                    activeSection === "portfolio"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "portfolio"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Projetos
                </p>
              </div>
              <div
                className={activeSection === "training" ? styles.active : ""}
                onClick={() => scrollToSection("training")}
                style={
                  activeSection === "training"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <BookOpen
                  className={styles.icon}
                  style={
                    activeSection === "training"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "training"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Formações
                </p>
              </div>
              <div
                className={activeSection === "certified" ? styles.active : ""}
                onClick={() => scrollToSection("certified")}
                style={
                  activeSection === "certified"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <CheckSquare
                  className={styles.icon}
                  style={
                    activeSection === "certified"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "certified"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Certificados
                </p>
              </div>
              <div
                className={activeSection === "contact" ? styles.active : ""}
                onClick={() => scrollToSection("contact")}
                style={
                  activeSection === "contact"
                    ? {
                        background: `rgba(${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(1, 3),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(3, 5),
                          16
                        )}, ${parseInt(
                          (themeColors?.color12 || "#5AA5CF").slice(5, 7),
                          16
                        )}, 0.25)`,
                      }
                    : {}
                }
              >
                <User
                  className={styles.icon}
                  style={
                    activeSection === "contact"
                      ? { color: themeColors?.color1 || "#27E7EC" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                />
                <p
                  className={styles.description}
                  style={
                    activeSection === "contact"
                      ? { color: themeColors?.color8 || "#F6F6F6" }
                      : { color: themeColors?.color2 || "#7072A2" }
                  }
                >
                  Contato
                </p>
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
