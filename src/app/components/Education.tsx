"use client";

import styles from "./Education.module.css";
import profileDataKo from "../data/profile.json";
import profileDataEn from "../data/profile_en.json";
import { useLanguage } from "../context/LanguageContext";

export default function Education() {
  const { language } = useLanguage();
  const { education } = language === "ko" ? profileDataKo : profileDataEn;

  return (
    <section className={styles.education} id="education">
      <div className={styles.content}>
        <h3 className={styles.groupTitle} data-reveal="soft">EDUCATION</h3>
        <ul className={styles.list}>
          {education.map((item, index) => (
            <li
              key={index}
              className={styles.card}
              data-reveal="soft"
              data-reveal-delay={String(index * 60)}
            >
              <span className={styles.period}>{item.period}</span>
              <div className={styles.body}>
                <h4 className={styles.title}>{item.title}</h4>
                {item.description && (
                  <p className={styles.description}>{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
