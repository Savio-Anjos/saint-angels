"use client";

import Image from "next/image";
import Xarrow from "react-xarrows";
import styles from "./styles.module.css";
import { useState } from "react";
import { useScreenWidth } from "@/Hook/hook";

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

/* ================= DESCRIÇÕES ================= */

const techDescriptions = {
  js: "JavaScript: Linguagem para interatividade em páginas web.",
  vs: "Visual Studio: IDE poderosa para desenvolvimento.",
  fasthfy: "Fastify: Framework Node.js rápido e eficiente.",
  next: "Next.js: Framework React com SSR e SSG.",
  ts: "TypeScript: JavaScript com tipagem estática.",
  css: "CSS: Estilização e layout de páginas web.",
  html: "HTML: Estrutura base das páginas web.",
  react: "React: Biblioteca para interfaces dinâmicas.",
  node: "Node.js: Ambiente backend em JavaScript.",
};

export function Technologies() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const { ref, isVisible } = useScreenWidth(0.2);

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

  return (
    <section
      ref={ref}
      className={`reveal from-bottom ${isVisible ? "show" : ""}`}
      style={{ overflow: "visible" }}
    >
      <div className={styles.page}>
        <h1 className={styles.title}>Tecnologias que utilizamos</h1>

        <div className={styles.container}>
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
              onMouseEnter={() => setHoveredTech(id)}
              onMouseLeave={() => setHoveredTech(null)}
            >
              <Image
                className={`${styles.techImage} ${style}`}
                src={logo}
                alt={id}
              />

              {hoveredTech === id && (
                <div className={styles.tooltip}>
                  {techDescriptions[id as keyof typeof techDescriptions]}
                </div>
              )}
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
        </div>
      </div>
    </section>
  );
}
