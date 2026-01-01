"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./styles.module.css";
import { TrainingProps } from "./types";

export function Training({ training, themeColors }: TrainingProps) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(t);
  }, []);

  const containerStyle = {
    backgroundColor: themeColors?.color15 || "#040C16",
  };

  const titleStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const componentsStyle = {
    backgroundColor: themeColors?.color3 || "#0F1A27",
    border: `1px solid ${themeColors?.color10 || "#1E546E"}`,
  };

  const cubeStyle = {
    backgroundColor: themeColors?.color9 || "#98A3A9",
  };

  const subTitleStyle = {
    color: themeColors?.color1 || "#27E7EC",
  };

  const facultyStyle = {
    color: themeColors?.color8 || "#F6F6F6",
  };

  const studyingStyle = {
    color: themeColors?.color12 || "#5AA5CF",
  };

  const dateStyle = {
    color: themeColors?.color2 || "#7072A2",
  };

  const circleStyle = {
    backgroundColor: themeColors?.color1 || "#27E7EC",
  };

  const nameCourseStyle = {
    color: themeColors?.color2 || "#7072A2",
  };

  return (
    <main className={styles.container} style={containerStyle}>
      <div
        className={styles.subContainer}
        style={{
          opacity: animate ? 1 : 0,
          transform: animate ? "translateX(0)" : "translateX(-120px)",
          transition: "opacity 1s ease, transform 1s ease",
        }}
      >
        <div className={styles.containerTitle}>
          <h1 className={styles.title} style={titleStyle}>
            Formações
          </h1>
        </div>

        {training.map((item, index) => (
          <section
            className={styles.components}
            key={index}
            style={componentsStyle}
          >
            <div className={styles.cube} style={cubeStyle}>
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
                <h2 className={styles.subTitle} style={subTitleStyle}>
                  {item.degree}
                </h2>
              </div>

              <div className={styles.containerFaculty}>
                <h3 className={styles.faculty} style={facultyStyle}>
                  {item.institution}
                </h3>
              </div>

              <div className={styles.containerStudying}>
                <h3 className={styles.studying} style={studyingStyle}>
                  {item.status}
                </h3>
              </div>

              <div className={styles.containerDate}>
                <p className={styles.date} style={dateStyle}>
                  {item.period}
                </p>
              </div>

              <div className={styles.containerCourse}>
                {item.courses.map((course, i) => (
                  <div className={styles.course} key={i}>
                    <div className={styles.circle} style={circleStyle} />
                    <p className={styles.nameCourse} style={nameCourseStyle}>
                      {course.name}
                    </p>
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
