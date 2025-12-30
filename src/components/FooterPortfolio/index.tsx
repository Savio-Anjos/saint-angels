"use client";

import styles from "./styles.module.css";
import { Instagram, Linkedin, GitHub } from "react-feather";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";

export default function FooterPortfolio() {
  return (
    <main className={styles.container}>
      <div className={styles.containerIcon}>
        <div className={styles.subContainerIcon}>
          <a
            href="https://www.instagram.com/savioanjos.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram className={styles.icon} />
          </a>

          <a
            href="https://www.linkedin.com/in/savio-anjos/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className={styles.icon} />
          </a>

          <a
            href="https://github.com/Savio-Anjos"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub className={styles.icon} />
          </a>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.containerTitle}>
          <h2 className={styles.title}>Sávio Anjos</h2>
          <p className={styles.description}>
            © 2025 Sávio Anjos. Todos os direitos reservados.
          </p>
        </div>
      </div>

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
