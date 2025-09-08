"use client";

import Image from "next/image";
import Xarrow from "react-xarrows";
import styles from "./styles.module.css";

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
      {/* Logo Central */}
      <div id="central" className={styles.central}>
        <Image src={logoCentral} alt="Logo Central" priority />
      </div>

      {/* Tecnologias - Esquerda */}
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

      {/* Embaixo (TypeScript separado da logo central) */}
      <div id="ts" className={`${styles.item} ${styles.bottom}`}>
        <Image src={logoTs} alt="TypeScript" />
      </div>

      {/* Tecnologias - Direita */}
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

      {/* Setas */}
      <Xarrow start="central" end="js" />
      <Xarrow start="central" end="vs" />
      <Xarrow start="central" end="fasthfy" />
      <Xarrow start="central" end="next" />
      <Xarrow start="central" end="ts" />
      <Xarrow start="central" end="css" />
      <Xarrow start="central" end="html" />
      <Xarrow start="central" end="react" />
      <Xarrow start="central" end="node" />
    </div>
  );
}
