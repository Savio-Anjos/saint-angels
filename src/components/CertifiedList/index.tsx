import Image from "next/image";
import styles from "./styles.module.css";

import arrowtop from "@/../public/arrow-top.svg";
import arrowbottom from "@/../public/arrow-bottom.svg";

interface Props {
  showAll: boolean;
}

export function CertifiedList({ showAll }: Props) {
  const items = [1, 2, 3, 4, 5, 6];
  const visible = showAll ? items : items.slice(0, 4);

  return (
    <section className={styles.containerList}>
      {visible.map((i) => (
        <div className={styles.list} key={i}>
          <p className={styles.platformNameList}>Udemy</p>

          <div className={styles.containerDescription}>
            <p className={styles.description}>
              Desenvolvimento web completo - 2022 + 20 projetos
            </p>
          </div>

          <div className={styles.containerImageIcon}>
            <Image
              src={arrowbottom}
              alt=""
              className={`${styles.imageIcon} ${styles.iconBottom}`}
            />
            <Image
              src={arrowtop}
              alt=""
              className={`${styles.imageIcon} ${styles.iconTop}`}
            />
          </div>

          <div className={styles.containerTimerList}>
            <p>114.5 h</p>
          </div>
        </div>
      ))}
    </section>
  );
}
