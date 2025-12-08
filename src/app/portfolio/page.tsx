import SideBar from "@/components/SideBar";
import styles from "./page.module.css";

export default function Portfolio() {
  return (
    <main className={styles.container}>
      <SideBar>
        <h1 className={styles.h1}>Portfolio Page</h1>
      </SideBar>
    </main>
  );
}
