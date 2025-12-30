"use client";

import Image, { StaticImageData } from "next/image";
import styles from "./styles.module.css";

export type TechItem = {
  id: string;
  logo: StaticImageData;
};

type TechCardMobileProps = {
  title: string;
  techs: TechItem[];
};

export function TechCardMobile({ title, techs }: TechCardMobileProps) {
  return (
    <main className={styles.container}>
      <div className={styles.content}>
        <div className={styles.containerTitle}>
          <h2 className={styles.title}>{title}</h2>
        </div>
        <section className={styles.card}>
          <div className={styles.grid}>
            {techs.map((tech) => (
              <div key={tech.id} className={styles.item}>
                <Image src={tech.logo} alt={tech.id} className={styles.image} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
