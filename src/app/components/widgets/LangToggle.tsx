'use client';

import styles from "./LangToggle.module.css";
import { useLanguage } from "../../context/LanguageContext";

export default function LangToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={styles.langToggle}>
      <button
        type="button"
        className={`${styles.langBtn} ${language === "ko" ? styles.langActive : ""}`}
        aria-pressed={language === "ko"}
        onClick={() => setLanguage("ko")}
      >
        KOR
      </button>
      <span className={styles.langDivider} aria-hidden="true">|</span>
      <button
        type="button"
        className={`${styles.langBtn} ${language === "en" ? styles.langActive : ""}`}
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
      >
        ENG
      </button>
    </div>
  );
}
