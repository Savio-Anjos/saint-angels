import styles from "./page.module.css";

import logoSaintAngels from "@/../public/logo-saintangels.svg";
import Image from "next/image";

export default function Header() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button className={styles.content}>
          <div>
            <p>Sobre</p>
          </div>
          <div className={styles.pontoAzul}></div>
          <div>
            <p>Projetos</p>
          </div>

          <div className={styles.containerLogo}>
            <Image src={logoSaintAngels} alt="imagem-logo" priority />

            <p> Saint Angels</p>
          </div>

          <div>
            <p> Tecnologias</p>
          </div>
          <div className={styles.pontoAzul}></div>
          <div>
            <p>Contato</p>
          </div>
        </button>
      </div>
    </div>
  );
}
