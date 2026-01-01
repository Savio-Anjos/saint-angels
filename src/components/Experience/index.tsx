import styles from "./styles.module.css";
import { ExperienceProps } from "./types";

export function Experience({
  title,
  company,
  date,
  description,
  isLast,
  themeColors,
}: ExperienceProps) {
  return (
    <main className={styles.containerList}>
      <div
        className={`${styles.list} ${isLast ? styles.last : ""}`}
        style={
          {
            "--color-blue-600": themeColors?.color4 || "#19A4B7",
            "--color-blue-500": themeColors?.color1 || "#27E7EC",
            "--color-gray-400": themeColors?.color7 || "#CFD0D0",
            "--color-gray-100": themeColors?.color8 || "#F6F6F6",
          } as React.CSSProperties
        }
      >
        <div className={styles.differentialTitle}>
          <div
            className={styles.circle}
            style={{
              backgroundColor: themeColors?.color1 || "#27E7EC",
            }}
          />
          <h2
            className={styles.subTitle}
            style={{
              color: themeColors?.color8 || "#F6F6F6",
            }}
          >
            {title}
          </h2>
        </div>

        <div className={styles.containerLocalJob}>
          <h3
            className={styles.localJob}
            style={{
              color: themeColors?.color1 || "#27E7EC",
            }}
          >
            {company}
          </h3>
        </div>

        <div className={styles.containerWorkDate}>
          <p
            className={styles.workDate}
            style={{
              color: themeColors?.color7 || "#CFD0D0",
            }}
          >
            {date}
          </p>
        </div>

        <div className={styles.containerDescription}>
          <p
            className={styles.description}
            style={{
              color: themeColors?.color8 || "#F6F6F6",
            }}
          >
            {description}
          </p>
        </div>
      </div>
    </main>
  );
}
