"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";
import instagram from "@/../public/Instagram.svg";
import whatsApp from "@/../public/WhatsApp.svg";
import linkedin from "@/../public/LinkedIn.svg";

import { useScreenWidth } from "@/Hook/hook";

export function Footer() {
  const { ref, isVisible } = useScreenWidth(0);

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
              <h2>Sobre</h2>
              <h2>Contato</h2>
              <h2>Projetos</h2>
              <h2>Tecnologias</h2>
              <h2>Escolher</h2>
              <h2>Fale conosco</h2>
              <h2>Colaboradores</h2>
              <h2>Trabalho</h2>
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
