"use client";

import Image from "next/image";
import Xarrow from "react-xarrows";
import styles from "./styles.module.css";

// Importação das imagens dos logos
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

export function Technologies() {
  return (
    <div className={styles.container}>
      {/* Logo central - ponto de origem das setas */}
      <div id="central" className={styles.central}>
        <Image
          className={styles.logo}
          src={logoCentral}
          alt="Logo Central"
          priority
        />
      </div>

      {/* Tecnologias da asa esquerda */}
      <div id="js" className={`${styles.item} ${styles.left}`}>
        <Image src={logoJs} alt="JavaScript" />
      </div>
      <div id="vs" className={`${styles.item} ${styles.left}`}>
        <Image src={logoVs} alt="Visual Studio" />
      </div>
      <div id="fasthfy" className={`${styles.item} ${styles.left}`}>
        <Image src={logoFasthfy} alt="Fasthfy" />
      </div>
      <div id="next" className={`${styles.item} ${styles.left}`}>
        <Image src={logoNext} alt="Next.js" />
      </div>

      {/* Tecnologia na base (TypeScript) - centralizada abaixo do logo */}
      <div id="ts" className={`${styles.item} ${styles.bottom} ${styles.ts}`}>
        <Image src={logoTs} alt="TypeScript" />
      </div>

      {/* Tecnologias da asa direita */}
      <div id="css" className={`${styles.item} ${styles.right}`}>
        <Image src={logoCss} alt="CSS" />
      </div>
      <div id="html" className={`${styles.item} ${styles.right}`}>
        <Image src={logoHtml} alt="HTML" />
      </div>
      <div id="react" className={`${styles.item} ${styles.right}`}>
        <Image src={logoReact} alt="React" />
      </div>
      <div id="node" className={`${styles.item} ${styles.right}`}>
        <Image src={logoNode} alt="Node.js" />
      </div>

      {/* Setas conectando o logo central às tecnologias */}
      {/* Cada Xarrow define uma conexão com propriedades como cor, âncora e espessura */}
      <Xarrow
        color="#19a4b7"
        start="central"
        end="js"
        path="straight"
        startAnchor={["left", "top"]}
        endAnchor="right"
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="vs"
        path="straight"
        startAnchor="left"
        endAnchor={["right", "top"]}
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="fasthfy"
        path="straight"
        startAnchor={["left", "bottom"]}
        endAnchor="right"
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="next"
        path="straight"
        startAnchor="left"
        endAnchor={["right", "bottom"]}
        strokeWidth={3}
        headSize={8}
      />
      {/* Seta do TypeScript com tamanho aumentado */}
      <Xarrow
        color="#19a4b7"
        start="central"
        end="ts"
        path="straight"
        startAnchor="bottom"
        endAnchor="top"
        strokeWidth={5} // Aumenta a espessura da seta
        headSize={5} // Aumenta o tamanho da ponta da seta
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="css"
        path="straight"
        startAnchor={["right", "top"]}
        endAnchor="left"
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="html"
        path="straight"
        startAnchor="right"
        endAnchor={["left", "top"]}
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="react"
        path="straight"
        startAnchor={["right", "bottom"]}
        endAnchor="left"
        strokeWidth={3}
        headSize={8}
      />
      <Xarrow
        color="#19a4b7"
        start="central"
        end="node"
        path="straight"
        startAnchor="right"
        endAnchor={["left", "bottom"]}
        strokeWidth={3}
        headSize={8}
      />
    </div>
  );
}
