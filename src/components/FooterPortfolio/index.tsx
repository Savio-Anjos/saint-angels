"use client";

import styles from "./styles.module.css";

import { Instagram, Linkedin, GitHub } from "react-feather";

import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";

export default function FooterPortfolio() {
  return (
    <main className={styles.container}>
      {/* Ícones canto superior direito */}
      <div className={styles.containerIcon}>
        <div className={styles.subContainerIcon}>
          <Instagram className={styles.icon} />
          <Linkedin className={styles.icon} />
          <GitHub className={styles.icon} />
        </div>
      </div>

      {/* Título no centro */}
      <div className={styles.content}>
        <div className={styles.containerTitle}>
          <h2 className={styles.title}>Sávio Anjos</h2>
          <p className={styles.description}>
            © 2025 Sávio Anjos. Todos os direitos reservados.
          </p>
        </div>
      </div>

      {/* Logo canto inferior esquerdo */}
      <div className={styles.containerLogo}>
        <Image
          className={styles.logo}
          src={logoSaintAngels}
          alt="logo"
          priority
        />
      </div>
    </main>
  );
}
