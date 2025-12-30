"use client";

import { CertifiedContainer } from "../CertifiedContainer";
import styles from "./styles.module.css";

export function CertifiedSection() {
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <div className={styles.containerTitle}>
          <h1>Licenças e Certificados</h1>
        </div>

        <CertifiedContainer />
      </div>
    </main>
  );
}
