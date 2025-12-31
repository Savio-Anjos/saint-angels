import Image from "next/image";
import styles from "./styles.module.css";

type CardMySkillsProps = {
  image: string;
  alt: string;
};

export default function CardMySkills({ image, alt }: CardMySkillsProps) {
  return (
    <div className={styles.skill}>
      <div className={styles.bar}></div>
      <div className={styles.containerImage}>
        <Image
          src={image}
          alt={alt}
          className={styles.image}
          width={64}
          height={64}
          priority
        />
      </div>
    </div>
  );
}
