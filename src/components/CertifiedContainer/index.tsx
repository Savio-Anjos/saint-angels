import { CertifiedSwitcher } from "../CertifiedSwitcher";
import styles from "./styles.module.css";
import { CertifiedContainerProps } from "./types";

export function CertifiedContainer({
  certificates,
  themeColors,
}: CertifiedContainerProps) {
  return (
    <main className={styles.container}>
      <div className={styles.component}>
        <CertifiedSwitcher
          certificates={certificates}
          themeColors={themeColors}
        />
      </div>
    </main>
  );
}
