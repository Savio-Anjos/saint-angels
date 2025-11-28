"use client";

import Image from "next/image";
import Xarrow from "react-xarrows";
import styles from "./styles.module.css";
import { useState } from "react";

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

const techDescriptions = {
  js: "JavaScript: Linguagem para interatividade em páginas web, usada em animações e apps dinâmicos.",
  vs: "Visual Studio: IDE para codificação em várias linguagens, com ferramentas de depuração e Git.",
  fasthfy:
    "Fasthfy: Framework Node.js para APIs rápidas, com arquitetura modular e eficiente.",
  next: "Next.js: Framework React para apps web com renderização no servidor e geração estática.",
  ts: "TypeScript: JavaScript com tipagem estática, ideal para projetos grandes e robustos.",
  css: "CSS: Define estilos e layouts de páginas web, criando designs responsivos e atraentes.",
  html: "HTML: Estrutura páginas web, definindo elementos como textos, links e imagens.",
  react:
    "React: Biblioteca para interfaces de usuário dinâmicas, baseada em componentes reutilizáveis.",
  node: "Node.js: Ambiente para apps backend rápidas, ideal para APIs e microserviços.",
};

export function Technologies() {
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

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
              className={`${styles.techImage} ${style} ${
                hoveredTech === id ? styles.hovered : ""
              }`}
              src={logo}
              alt={id}
            />
            {hoveredTech === id && (
              <div
                className={`${styles.tooltip} bg-gray-800 text-white p-2 rounded absolute z-10`}
              >
                {techDescriptions[id as keyof typeof techDescriptions]}
              </div>
            )}
          </div>
        ))}

        {techs.map(({ id }) => (
          <Xarrow
            key={id}
            color="#19a4b7"
            start="central"
            end={id}
            path="straight"
            startAnchor={
              ["js", "vs", "fasthfy", "next"].includes(id)
                ? [
                    "left",
                    id === "next"
                      ? "middle"
                      : id === "fasthfy"
                      ? "bottom"
                      : "top",
                  ]
                : id === "ts"
                ? "bottom"
                : [
                    "right",
                    id === "react"
                      ? "bottom"
                      : id === "node"
                      ? "bottom"
                      : id === "html"
                      ? "top"
                      : "top",
                  ]
            }
            endAnchor={
              ["js", "vs", "fasthfy"].includes(id)
                ? "right"
                : id === "next"
                ? ["left", "middle"]
                : id === "ts"
                ? "top"
                : "left"
            }
            strokeWidth={3}
            headSize={8}
          />
        ))}
      </div>
    </div>
  );
}
