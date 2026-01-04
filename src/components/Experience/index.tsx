import styles from "./styles.module.css";
import { ExperienceProps } from "./types";

function calculateDuration(startDate: string, endDate?: string): string {
  const start = new Date(`${startDate}-01`);
  const end = endDate ? new Date(`${endDate}-01`) : new Date();

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1;

  if (totalMonths <= 0) totalMonths = 1;

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return `${months} ${months === 1 ? "mês" : "meses"}`;
  }

  if (months === 0) {
    return `${years} ${years === 1 ? "ano" : "anos"}`;
  }

  return `${years} ${years === 1 ? "ano" : "anos"} e ${months} ${
    months === 1 ? "mês" : "meses"
  }`;
}

function formatPeriod(startDate: string, endDate?: string) {
  const duration = calculateDuration(startDate, endDate);

  const startFormatted = new Date(`${startDate}-01`).toLocaleDateString(
    "pt-BR",
    {
      month: "short",
      year: "numeric",
    }
  );

  const endFormatted = endDate
    ? new Date(`${endDate}-01`).toLocaleDateString("pt-BR", {
        month: "short",
        year: "numeric",
      })
    : "atual";

  return `${startFormatted} - ${endFormatted} (${duration})`;
}

export function Experience({
  title,
  company,
  startDate,
  endDate,
  description,
  isLast,
  themeColors,
}: ExperienceProps) {
  const period = formatPeriod(startDate, endDate);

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
            {period}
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
