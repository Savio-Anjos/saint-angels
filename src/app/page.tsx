import styles from "./page.module.css";
import Header from "./components/header/page";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <h1>Hello World</h1>
    </div>
  );
}
