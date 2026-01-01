"use client";

import { CertifiedContainer } from "../CertifiedContainer";
import styles from "./styles.module.css";
import { CertifiedSectionProps } from "./types";

export function CertifiedSection({
  certificates,
  themeColors,
}: CertifiedSectionProps & { themeColors?: any }) {
  if (!certificates.length) return null;

  return (
    <main
      className={styles.main}
      style={{
        backgroundColor: themeColors?.color15 || "#040C16",
      }}
    >
      <div className={styles.inner}>
        <div className={styles.containerTitle}>
          <h1
            style={{
              color: themeColors?.color8 || "#F6F6F6",
            }}
          >
            Licenças e Certificados
          </h1>
        </div>

        <CertifiedContainer
          certificates={certificates}
          themeColors={themeColors}
        />
      </div>
    </main>
  );
}
