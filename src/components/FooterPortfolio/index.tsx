// Updated FooterPortfolio component
"use client";

import styles from "./styles.module.css";
import { Instagram, Linkedin, GitHub } from "react-feather";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";
import { FooterPortfolioProps } from "./types";

export default function FooterPortfolio({
  name,
  socialLinks,
}: FooterPortfolioProps) {
  const currentYear = new Date().getFullYear();

  const renderSocialIcon = (link: {
    type: "instagram" | "linkedin" | "github";
    url: string;
  }) => {
    switch (link.type) {
      case "instagram":
        return <Instagram className={styles.icon} />;
      case "linkedin":
        return <Linkedin className={styles.icon} />;
      case "github":
        return <GitHub className={styles.icon} />;
      default:
        return null;
    }
  };

  return (
    <main className={styles.container}>
      <div className={styles.containerIcon}>
        <div className={styles.subContainerIcon}>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {renderSocialIcon(link)}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.containerTitle}>
          <h2 className={styles.title}>{name}</h2>
          <p className={styles.description}>
            © {currentYear} {name}. Todos os direitos reservados.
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
