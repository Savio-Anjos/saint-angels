import styles from "./styles.module.css";

interface Props {
  title: string;
  technologies: string[];
}

export function ExperienceCardItem({ title, technologies }: Props) {
  return (
    <div className={styles.cardTechnologies}>
      <div className={styles.containerTitleCard}>
        <h2 className={styles.titleCard}>{title}</h2>
      </div>

      <div className={styles.containerTechnologies}>
        {technologies.map((tech) => (
          <div key={tech} className={styles.technologies}>
            <h3>{tech}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
