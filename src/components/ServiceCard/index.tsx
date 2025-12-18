import Image from "next/image";
import bar from "@/../public/bar.svg";
import styles from "./styles.module.css";

export function ServiceCard({
  icon: Icon,
  title,
  description,
  items,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  items: string[];
}) {
  return (
    <div className={styles.card}>
      <div className={styles.containerBar}>
        <Image className={styles.bar} src={bar} alt="image-logo" priority />
      </div>

      <div className={styles.icon}></div>

      <div className={styles.subTitle}>
        <h2>{title}</h2>
      </div>

      <div className={styles.textContainer}>
        <p className={`${styles.text} ${styles.emphasis}`}>{description}</p>
      </div>

      <div className={styles.ability}>
        {items.map((item) => (
          <div key={item} className={styles.itens}>
            <div className={styles.point}></div>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
