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

export function CollaboratorCard({
  name,
  username,
  role,
  description,
  link,
  profileImage,
}: CollaboratorCardProps) {
  const router = useRouter();

  return (
    <section
      onClick={() => router.push(`/portfolios/${username}`)}
      className={styles.card}
      role="article"
    >
      <div className={styles.iconUser}>
        <Image
          src={profileImage}
          alt={`Foto de perfil de ${name}`}
          width={400}
          height={400}
          className={styles.userIcon}
        />
      </div>
      <div className={styles["card-content"]}>
        <h2>{name}</h2>
        <h3 className={styles.subTitle}>{role}</h3>
        <div className={styles.containerText}>
          <p className={styles.text}>{description}</p>
        </div>
        <div className={styles.containerAdd}>
          <a
            href={link}
            className={styles.add}
            aria-label={`Saiba mais sobre ${name}`}
          >
            Saiba mais
          </a>
        </div>
      </div>
    </section>
  );
}
