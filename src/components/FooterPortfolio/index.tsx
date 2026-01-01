"use client";

import styles from "./styles.module.css";
import { Instagram, Linkedin, GitHub } from "react-feather";
import Image from "next/image";
import logoSaintAngels from "@/../public/logo-saintangels.svg";
import { FooterPortfolioProps } from "./types";
import { useState } from "react";

export default function FooterPortfolio({
  name,
  socialLinks,
  themeColors,
}: FooterPortfolioProps) {
  const currentYear = new Date().getFullYear();

  const containerStyle = {
    backgroundColor: themeColors?.color15 || "#040C16",
    borderTop: `1px solid ${themeColors?.color2 || "#7072A2"}`,
  };

  const titleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const descriptionStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const iconStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const iconHoverStyle = {
    color: themeColors?.color4 || "#19A4B7",
  };

  const renderSocialIcon = (
    link: {
      type: "instagram" | "linkedin" | "github";
      url: string;
    },
    isHovered: boolean
  ) => {
    const baseStyle = { ...iconStyle, ...(isHovered ? iconHoverStyle : {}) };
    switch (link.type) {
      case "instagram":
        return <Instagram className={styles.icon} style={baseStyle} />;
      case "linkedin":
        return <Linkedin className={styles.icon} style={baseStyle} />;
      case "github":
        return <GitHub className={styles.icon} style={baseStyle} />;
      default:
        return null;
    }
  };

  const [hoveredIcon, setHoveredIcon] = useState<string | null>(null);

  return (
    <main className={styles.container} style={containerStyle}>
      <div className={styles.containerIcon}>
        <div className={styles.subContainerIcon}>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIcon(link.type)}
              onMouseLeave={() => setHoveredIcon(null)}
            >
              {renderSocialIcon(link, hoveredIcon === link.type)}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.containerTitle}>
          <h2 className={styles.title} style={titleStyle}>
            {name}
          </h2>
          <p className={styles.description} style={descriptionStyle}>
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
