"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./styles.module.css";
import { TrainingProps } from "./types";

export function Training({ training }: TrainingProps) {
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

        {training.map((item, index) => (
          <section className={styles.components} key={index}>
            <div className={styles.cube}>
              <Image
                src={item.logo}
                alt={item.institution}
                className={styles.image}
                width={120}
                height={120}
              />
            </div>

            <div>
              <div className={styles.containerSubTitle}>
                <h2 className={styles.subTitle}>{item.degree}</h2>
              </div>

              <div className={styles.containerFaculty}>
                <h3 className={styles.faculty}>{item.institution}</h3>
              </div>

              <div className={styles.containerStudying}>
                <h3 className={styles.studying}>{item.status}</h3>
              </div>

              <div className={styles.containerDate}>
                <p className={styles.date}>{item.period}</p>
              </div>

              <div className={styles.containerCourse}>
                {item.courses.map((course, i) => (
                  <div className={styles.course} key={i}>
                    <div className={styles.circle} />
                    <p className={styles.nameCourse}>{course.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
