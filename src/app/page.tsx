import { Hero } from "@/components/Hero";
import styles from "./page.module.css";
import { Header } from "@/components/Header";
import { WhoAre } from "@/components/WhoAre";
import { OurProjects } from "@/components/OurProjects";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
      <WhoAre />
      <OurProjects />
      <Contact />
    </main>
  );
}
