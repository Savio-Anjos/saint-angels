import styles from "./styles.module.css";

interface Props {
  title: string;
  company: string;
  date: string;
  description: string;
  isLast?: boolean;
}

export function ExperienceListItem({
  title,
  company,
  date,
  description,
  isLast,
}: Props) {
  return (
    <main className={styles.containerList}>
      <div className={`${styles.list} ${isLast ? styles.last : ""}`}>
        <div className={styles.differentialTitle}>
          <div className={styles.circle} />
          <h2 className={styles.subTitle}>{title}</h2>
        </div>

        <div className={styles.containerLocalJob}>
          <h3 className={styles.localJob}>{company}</h3>
        </div>

        <div className={styles.containerWorkDate}>
          <p className={styles.workDate}>{date}</p>
        </div>

        <div className={styles.containerDescription}>
          <p className={styles.description}>{description}</p>
        </div>
      </div>
    </main>
  );
}
