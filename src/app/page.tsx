import { Hero } from "@/components/Hero";
import styles from "./page.module.css";

import { WhoAre } from "@/components/WhoAre";
import { OurProjects } from "@/components/OurProjects";
import { Collaborators } from "@/components/Collaborators";
import { Technologies } from "@/components/Technologies";


export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
      <WhoAre />
      <OurProjects />
      <Technologies />
      <Collaborators />
    </main>
  );
}
