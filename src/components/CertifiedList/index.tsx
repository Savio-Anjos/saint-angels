"use client";

import { useState } from "react";
import Image from "next/image";

import styles from "./styles.module.css";
import arrowtop from "@/../public/arrow-top.svg";
import arrowbottom from "@/../public/arrow-bottom.svg";
import { CertifiedListProps } from "./types";

export function CertifiedList({
  certificates,
  showAll,
  themeColors,
}: CertifiedListProps) {
  const visible = showAll ? certificates : certificates.slice(0, 4);

  return (
    <section className={styles.containerList}>
      {visible.map((cert) =>
        cert.credentialUrl ? (
          <a
            key={cert.id}
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.list}
            style={{
              background: `linear-gradient(to right, ${themeColors?.color13}, ${themeColors?.color10})`,
            }}
          >
            <p
              className={styles.platformNameList}
              style={{ color: themeColors?.color1 }}
            >
              {cert.platform}
            </p>

            <div className={styles.containerDescription}>
              <p
                className={styles.description}
                style={{ color: themeColors?.color8 }}
              >
                {cert.title}
              </p>
            </div>

            <div className={styles.containerImageIcon}>
              <Image src={arrowbottom} alt="" className={styles.iconBottom} />
              <Image src={arrowtop} alt="" className={styles.iconTop} />
            </div>

            <div className={styles.containerTimerList}>
              <p>{cert.workload}</p>
            </div>
          </a>
        ) : (
          <div
            key={cert.id}
            className={styles.list}
            style={{
              background: `linear-gradient(to right, ${themeColors?.color13}, ${themeColors?.color10})`,
            }}
          >
            <p
              className={styles.platformNameList}
              style={{ color: themeColors?.color1 }}
            >
              {cert.platform}
            </p>

            <div className={styles.containerDescription}>
              <p
                className={styles.description}
                style={{ color: themeColors?.color8 }}
              >
                {cert.title}
              </p>
            </div>

            <div className={styles.containerImageIcon}>
              <Image src={arrowbottom} alt="" className={styles.iconBottom} />
              <Image src={arrowtop} alt="" className={styles.iconTop} />
            </div>

            <div className={styles.containerTimerList}>
              <p style={{ color: themeColors?.color2 }}>{cert.workload}</p>
            </div>
          </div>
        )
      )}
    </section>
  );
}
