"use client";

import Image from "next/image";
import Xarrow from "react-xarrows";
import styles from "./styles.module.css";
import { useState, useEffect } from "react";
import { useScreenWidth } from "@/Hook/hook";

import {
  TechCardMobile,
  TechItem,
} from "@/components/TechCardMobile/TechCardMobile";

import logoCentral from "@/../public/logo-saintangels.svg";
import logoJs from "@/../public/logo-javascript.svg";
import logoVs from "@/../public/visual-studio.svg";
import logoNext from "@/../public/logo-next.svg";
import logoFasthfy from "@/../public/logo-fasth-fy.svg";
import logoTs from "@/../public/logo-typescript.svg";
import logoNode from "@/../public/logo-node.svg";
import logoReact from "@/../public/logo-react.svg";
import logoHtml from "@/../public/logo-html.svg";
import logoCss from "@/../public/logo.css.svg";

const frontEndTechs: TechItem[] = [
  { id: "js", logo: logoJs },
  { id: "ts", logo: logoTs },
  { id: "react", logo: logoReact },
  { id: "next", logo: logoNext },
  { id: "html", logo: logoHtml },
  { id: "css", logo: logoCss },
];

const backEndTechs: TechItem[] = [
  { id: "node", logo: logoNode },
  { id: "fasthfy", logo: logoFasthfy },
  { id: "vs", logo: logoVs },
];

const techs = [
  { id: "js", logo: logoJs, style: styles.javascript },
  { id: "vs", logo: logoVs, style: styles.vs },
  { id: "fasthfy", logo: logoFasthfy, style: styles.fasthfy },
  { id: "next", logo: logoNext, style: styles.next },
  { id: "ts", logo: logoTs, style: styles.ts, extra: styles.bottom },
  { id: "css", logo: logoCss, style: styles.css, extra: styles.right },
  { id: "html", logo: logoHtml, style: styles.html, extra: styles.right },
  { id: "react", logo: logoReact, style: styles.react, extra: styles.right },
  { id: "node", logo: logoNode, style: styles.node, extra: styles.right },
];

export function Technologies() {
  const { ref, isVisible } = useScreenWidth(0.2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 1200);
    checkMobile();

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section
      ref={ref}
      className={`reveal from-bottom ${isVisible ? "show" : ""}`}
      style={{ overflow: "visible" }}
    >
      <div className={styles.page}>
        <h1 className={styles.title}>Tecnologias que utilizamos</h1>

        <div className={styles.container}>
          {isMobile ? (
            <div className={styles.containerCardsWrapper}>
              <div className={styles.cardsWrapper}>
                <TechCardMobile title="Front-end" techs={frontEndTechs} />
                <TechCardMobile title="Back-end" techs={backEndTechs} />
              </div>
            </div>
          ) : (
            <>
              <div id="central" className={styles.central}>
                <Image
                  className={styles.logo}
                  src={logoCentral}
                  alt="Logo Central"
                  priority
                />
              </div>

              {techs.map(({ id, logo, style, extra }) => (
                <div
                  key={id}
                  id={id}
                  className={`${styles.item} ${extra ?? styles.left}`}
                >
                  <Image
                    className={`${styles.techImage} ${style}`}
                    src={logo}
                    alt={id}
                  />
                </div>
              ))}

              {techs.map(({ id }) => (
                <Xarrow
                  key={id}
                  start="central"
                  end={id}
                  color="#19a4b7"
                  strokeWidth={3}
                  headSize={8}
                  path="straight"
                />
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
