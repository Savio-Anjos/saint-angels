"use client";

import styles from "./styles.module.css";
import { useScreenWidth } from "@/Hook/hook";

export function WhoAre() {
  const { ref, isVisible } = useScreenWidth(0);

  return (
    <section
      ref={ref}
      className={`reveal from-left ${isVisible ? "show" : ""} ${
        styles.container
      }`}
    >
      <div className={styles.box}>
        <h2>
          Quem somos <span>?</span>
        </h2>

        <p className={styles.description}>
          <span className={styles.name}>Saint Angels</span> é uma empresa
          inovadora no desenvolvimento de software, dedicada a transformar
          ideias em soluções tecnológicas que impulsionam o futuro. Com foco na
          excelência, criamos projetos personalizados que atendem às
          necessidades de nossos clientes, combinando criatividade, segurança e
          alta performance.
        </p>
      </div>
    </section>
  );
}
