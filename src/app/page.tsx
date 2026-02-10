"use client";

import styles from "./page.module.css";

import { Hero } from "@/components/Hero";
import { WhoAre } from "@/components/WhoAre";
import { OurProjects } from "@/components/OurProjects";
import { Footer } from "@/components/Footer";
import { OurServices } from "@/components/OurServices";
import { Collaborators } from "@/components/Collaborators";
import { Contact } from "@/components/Contact";
import { Technologies } from "@/components/Technologies";
import KeyDifferentiators from "@/components/KeyDifferentiators";

import { HeaderMobile } from "@/components/HeaderMobile";

export default function Home() {
  return (
    <main className={styles.container}>
      <HeaderMobile />

      <Hero />

      <section id="sobre">
        <WhoAre />
      </section>

      <section id="servicos">
        <OurServices />
      </section>

      <section id="projetos">
        <OurProjects />
      </section>

      <section id="tecnologias">
        <Technologies />
      </section>

      <KeyDifferentiators />

      <section id="contato">
        <Contact />
      </section>

      <section id="colaboradores">
        <Collaborators />
      </section>

      <Footer />
    </main>
  );
}
