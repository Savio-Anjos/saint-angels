"use client";

import { CertifiedContainer } from "../CertifiedContainer";
import styles from "./styles.module.css";
import { CertifiedSectionProps } from "./types";

export function CertifiedSection({ certificates }: CertifiedSectionProps) {
  if (!certificates.length) return null;

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <div className={styles.containerTitle}>
          <h1>Licenças e Certificados</h1>
        </div>

        <CertifiedContainer certificates={certificates} />
      </div>
    </main>
  );
}
