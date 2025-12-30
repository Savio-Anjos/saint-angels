import { CertifiedSwitcher } from "../CertifiedSwitcher";
import styles from "./styles.module.css";

export function CertifiedContainer() {
  return (
    <main className={styles.container}>
      <div className={styles.component}>
        <CertifiedSwitcher />
      </div>
    </main>
  );
}
