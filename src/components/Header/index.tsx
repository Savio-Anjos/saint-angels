import styles from "./styles.module.css";

import logoSaintAngels from "@/../public/logo-saintangels.svg";

import Image from "next/image";

export function Header() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <nav className={styles.content}>
          <div className={styles.navItem}>
            <p>Sobre</p>
          </div>
          <div className={styles.bluePoint}></div>
          <div className={styles.navItem}>
            <p>Projetos</p>
          </div>
          <div className={styles.bluePoint}></div>
          <div className={styles.navItem}>
            <p>Serviços</p>
          </div>

          <div className={styles.containerLogo}>
            <Image
              className={styles.logo}
              src={logoSaintAngels}
              alt="image-logo"
              priority
            />

            <p className={styles.saintAngels}> SAINT ANGELS</p>
          </div>

          <div className={styles.navItem}>
            <p> Tecnologias</p>
          </div>
          <div className={styles.bluePoint}></div>
          <div className={styles.navItem}>
            <p>Contato</p>
          </div>
          <div className={styles.bluePoint}></div>
          <div className={styles.navItem}>
            <p>Colaboradores</p>
          </div>
        </nav>
      </div>
    </div>
  );
}
