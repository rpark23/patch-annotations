import Image from "next/image";
import styles from "./page.module.css";

import Viewer from "@/components/viewer";

export default function Home() {
  return (
    <div className={styles.container}>
      <h2>TCGA Patch Viewer</h2>
      <p className={styles.patientId}>TCGA-05-4405-01Z-00-DX1</p>
      <Viewer src="/patches/10240_8192.jpg" alt="Tissue patch" width={512} height={512} />
    </div>
  );
}
