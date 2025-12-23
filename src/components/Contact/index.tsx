"use client";

import styles from "./styles.module.css";
import Image from "next/image";
import globo from "@/../public/globo.svg";
import { useScreenWidth } from "@/Hook/hook";

export function Contact() {
  const showGlobo = useScreenWidth(1100);

  return (
    <div className={styles.container}>
      <div className={styles.containerTitle}>
        <h1 className={styles.title}>Fale conosco</h1>
      </div>

      <div className={styles.content}>
        {showGlobo && (
          <section className={styles.globo}>
            <Image
              className={styles.imageGlobo}
              src={globo}
              alt="globo"
              priority
              fill
              unoptimized
              style={{ objectFit: "cover" }}
            />
          </section>
        )}

        <section className={styles.contactContainer}>
          <div className={styles.contact}>
            <div>
              <label htmlFor="Email"></label>
              <input
                type="email"
                name="Email"
                placeholder="Email"
                className={styles.email}
              />
            </div>

            <div>
              <label htmlFor="fone"></label>
              <input
                type="tel"
                name="fone"
                id="fone"
                placeholder="Fone"
                className={styles.fone}
                pattern="\(\d{2}\)\s\d{5}-\d{4}"
                required
              />
            </div>

            <div>
              <label htmlFor="text"></label>
              <input
                type="text"
                placeholder="Mensagem"
                className={styles.text}
              />
            </div>
          </div>

          <div className={styles.containerButton}>
            <button className={styles.button}>Enviar</button>
          </div>
        </section>
      </div>
    </div>
  );
}
