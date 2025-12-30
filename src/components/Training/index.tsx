"use client";

import { useEffect, useState } from "react";
import styles from "./styles.module.css";
import Image from "next/image";
import logoanhanguerra from "@/../public/logo-anhanguera.webp";

export function Training() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className={styles.container}>
      <div
        className={styles.subContainer}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(-120px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <div className={styles.containerTitle}>
          <h1 className={styles.title}>Formações</h1>
        </div>

        <section className={styles.components}>
          <div className={styles.cube}>
            <Image
              src={logoanhanguerra}
              alt="Logo"
              className={styles.image}
              priority
            />
          </div>

          <div>
            <div className={styles.containerSubTitle}>
              <h2 className={styles.subTitle}>Engenharia de Software</h2>
            </div>

            <div className={styles.containerFaculty}>
              <h3 className={styles.faculty}>Universidade Anhanguera</h3>
            </div>

            <div className={styles.containerStudying}>
              <h3 className={styles.studying}>Cursando - 3º Semestre</h3>
            </div>

            <div className={styles.containerDate}>
              <p className={styles.date}>2023 - 2025</p>
            </div>

            <div className={styles.containerCourse}>
              <div className={styles.course}>
                <div className={styles.circle}></div>
                <p className={styles.nameCourse}>Desenvolvimento de Software</p>
              </div>

              <div className={styles.course}>
                <div className={styles.circle}></div>
                <p className={styles.nameCourse}>Desenvolvimento de Software</p>
              </div>

              <div className={styles.course}>
                <div className={styles.circle}></div>
                <p className={styles.nameCourse}>Desenvolvimento de Software</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
