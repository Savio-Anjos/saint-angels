import SideBar from "@/components/SideBar";
import styles from "./page.module.css";
import AboutMe from "@/components/AboutMe";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <SideBar />

      <AboutMe />
    </main>
  );
}
