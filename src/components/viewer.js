"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./viewer.module.css";

export default function Viewer({ src, alt = "JPEG image", width = 512, height = 512 }) {
  const [i, set_i] = useState(0);
  const [currFile, setCurrFile] = useState("10240_8192.jpg");
  const [currFrac, setCurrFrac] = useState(0.312);
  const [currAnnotation, setCurrAnnotation] = useState({});
  const [files, setFiles] = useState([]);
  const [patchInfo, setPatchInfo] = useState({});
  
  async function fetchAnnotation(filename) {
    const res = await fetch("/annotations/" + filename + ".json");
    const data = await res.json();
    console.log(data);
    setCurrAnnotation(data);
  }

  useEffect(() => {
    async function fetchPatches() {
      const res = await fetch("/api/list-patches");
      const data = await res.json();
      setFiles(data);
    }

    async function fetchPatchInfo() {
      const res = await fetch("/patch_info/TCGA-05-4405-01Z-00-DX1.json");
      const data = await res.json();
      console.log(data)
      setPatchInfo(data);
    }
    fetchPatches();
    fetchPatchInfo();
    fetchAnnotation("10240_8192")
  }, []); 

  function prevPatch() {
    setCurrFile(files[i-1]);
    setCurrFrac(patchInfo[files[i-1]]);
    fetchAnnotation(files[i-1].slice(0, -4))
    set_i(i-1);

    
  }

  function nextPatch() {
    setCurrFile(files[i+1]);
    setCurrFrac(patchInfo[files[i+1]]);
    fetchAnnotation(files[i+1].slice(0, -4))
    set_i(i+1);
  }

  return (
    <div className={styles.container}>
      <p className={styles.counter}>{i+1} / {files.length}</p>
      <div className={styles.arrowsContainer}>
        <button onClick={prevPatch} disabled={i<=0}>&larr;</button>
        <div className="rounded-2xl shadow-lg overflow-hidden border border-gray-200">
          <Image
            src={"/patches/" + currFile}
            alt={alt}
            width={width}
            height={height}
            className="object-contain"
          />
        </div>
        <button onClick={nextPatch} disabled={i>=files.length-1} >&rarr;</button>
      </div>
      
      <p><strong>Tissue Percentage</strong>: {(currFrac*100).toFixed(1)}%</p>
      
      {currAnnotation ? <div className={styles.annotations}>
        <p><strong>Growth pattern(s)</strong>: {currAnnotation["growth_patterns"] ? currAnnotation["growth_patterns"].join(", ") : null}</p>
        <p><strong>Mucinous status</strong>: {currAnnotation["mucinous_status"]}</p>
        <p><strong>Spread through airways (STAS)</strong>: {currAnnotation["STAS"]}</p>
      </div> : null}
      
      
    </div>
  );
}
