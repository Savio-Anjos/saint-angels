import Image from "next/image";
import styles from "./styles.module.css";
import arrowtop from "@/../public/arrow-top.svg";
import arrowbottom from "@/../public/arrow-bottom.svg";
import { CertifiedListProps } from "./types";

export function CertifiedList({ certificates, showAll }: CertifiedListProps) {
  const visible = showAll ? certificates : certificates.slice(0, 4);

  return (
    <section className={styles.containerList}>
      {visible.map((cert) => (
        <div className={styles.list} key={cert.id}>
          <p className={styles.platformNameList}>{cert.platform}</p>

          <div className={styles.containerDescription}>
            <p className={styles.description}>{cert.title}</p>
          </div>

          <div className={styles.containerImageIcon}>
            <Image src={arrowbottom} alt="" className={styles.iconBottom} />
            <Image src={arrowtop} alt="" className={styles.iconTop} />
          </div>

          <div className={styles.containerTimerList}>
            <p>{cert.workload}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
