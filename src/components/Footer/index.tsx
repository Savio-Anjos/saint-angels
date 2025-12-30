"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";
import instagram from "@/../public/Instagram.svg";
import whatsApp from "@/../public/WhatsApp.svg";
import linkedin from "@/../public/LinkedIn.svg";

import { useCallback } from "react";
import { useScreenWidth } from "@/Hook/hook";

export function Footer() {
  const { ref, isVisible } = useScreenWidth(0);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;

    const offset = -120;
    const topPos =
      element.getBoundingClientRect().top + window.pageYOffset + offset;

    window.scrollTo({
      top: topPos,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className={styles.container}>
      <section
        ref={ref}
        className={`reveal from-bottom ${isVisible ? "show" : ""}`}
      >
        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.left}>
              <Image
                className={styles.logo}
                src={logoSaintAngels}
                alt="logo"
                priority
              />
              <p className={styles.email}>SaintAngelsCompany@gmail.com</p>
            </div>

            <div className={styles.right}>
              <Image className={styles.icon} src={instagram} alt="instagram" />
              <Image className={styles.icon} src={linkedin} alt="linkedin" />
              <Image className={styles.icon} src={whatsApp} alt="whatsapp" />
            </div>
          </div>

          <div className={styles.body}>
            <h1 className={styles.slogan}>
              SaintAngels - As asas que farão o seu negócio decolar.
            </h1>

            <div className={styles.menu}>
              <h2 onClick={() => scrollToSection("sobre")}>Sobre</h2>
              <h2 onClick={() => scrollToSection("contato")}>Contato</h2>
              <h2 onClick={() => scrollToSection("projetos")}>Projetos</h2>
              <h2 onClick={() => scrollToSection("tecnologias")}>
                Tecnologias
              </h2>
              <h2 onClick={() => scrollToSection("servicos")}>Escolher</h2>
              <h2 onClick={() => scrollToSection("contato")}>Fale conosco</h2>
              <h2 onClick={() => scrollToSection("colaboradores")}>
                Colaboradores
              </h2>
              <h2 onClick={() => scrollToSection("trabalho")}>Trabalho</h2>
            </div>
          </div>

          <div className={styles.footer}>
            <p>© 2024 Saint Angels. Todos os direitos reservados.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
