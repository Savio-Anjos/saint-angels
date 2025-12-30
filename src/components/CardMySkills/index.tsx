import Image, { StaticImageData } from "next/image";
import styles from "./styles.module.css";

type CardMySkillsProps = {
  image: StaticImageData;
  alt: string;
};

export default function CardMySkills({ image, alt }: CardMySkillsProps) {
  return (
    <div className={styles.Skill}>
      <Image src={image} alt={alt} className={styles.image} priority />
    </div>
  );
}
