"use client";

import { useRouter } from "next/navigation";
import styles from "./styles.module.css";
import Image from "next/image";

interface CollaboratorCardProps {
  name: string;
  username: string;
  role: string;
  description: string;
  link: string;
  profileImage: string;
}

export function CollaboratorCard(props: CollaboratorCardProps) {
  const router = useRouter();

  return (
    <main className={styles.container}>
      <section className={styles.card}>
        <div className={styles.iconUser}>
          <Image
            src={props.profileImage}
            alt={props.name}
            width={400}
            height={400}
            className={styles.userIcon}
          />
        </div>

        <div className={styles["card-content"]}>
          <div>
            <h2 className={styles.title}>{props.name}</h2>
          </div>
          <h3 className={styles.subTitle}>{props.role}</h3>

          <div className={styles.containerText}>
            <p className={styles.text}>{props.description}</p>
          </div>
        </div>
        <div className={styles.containerAdd}>
          <a
            className={styles.add}
            href={props.link}
            onClick={() => router.push(`/portfolios/${props.username}`)}
          >
            Saiba mais
          </a>
        </div>
      </section>
    </main>
  );
}
