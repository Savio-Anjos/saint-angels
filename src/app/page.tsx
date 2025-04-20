import { Hero } from "@/components/Hero";
import styles from "./page.module.css";
import { Header } from "@/components/header";

export default function Home() {
  return (
    <main className={styles.container}>
      <Hero />
    </main>
  );
}
