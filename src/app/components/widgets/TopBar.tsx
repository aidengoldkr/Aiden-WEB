"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import LangToggle from "./LangToggle";
import styles from "./TopBar.module.css";
import { useLanguage } from "../../context/LanguageContext";

// Ids must match the `id` of the corresponding <section>s.
const TABS = [
  { id: "hello", ko: "소개", en: "About" },
  { id: "journey", ko: "여정", en: "Journey" },
  { id: "education", ko: "교육", en: "Education" },
  { id: "projects", ko: "프로젝트", en: "Projects" },
  { id: "elsewhere", ko: "연락처", en: "Contact" },
];

const SECTION_IDS = ["hero", ...TABS.map((tab) => tab.id)];

export default function TopBar() {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState("hero");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const middle = window.scrollY + window.innerHeight / 2;
      const current = SECTION_IDS.find((id) => {
        const el = document.getElementById(id);
        return (
          el && middle >= el.offsetTop && middle < el.offsetTop + el.offsetHeight
        );
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setIsMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={styles.topBar}>
      <a href="#hero" className={styles.brand} onClick={(e) => goTo(e, "hero")}>
        Aidengoldkr
      </a>

      <nav
        id="section-tabs"
        className={`${styles.tabs} ${isMenuOpen ? styles.tabsOpen : ""}`}
        aria-label={language === "ko" ? "섹션 이동" : "Sections"}
      >
        {TABS.map((tab) => (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            className={`${styles.tab} ${activeSection === tab.id ? styles.tabActive : ""}`}
            aria-current={activeSection === tab.id ? "true" : undefined}
            onClick={(e) => goTo(e, tab.id)}
          >
            {tab[language]}
          </a>
        ))}
      </nav>

      <div className={styles.actions}>
        <LangToggle />
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-label={language === "ko" ? "메뉴" : "Menu"}
          aria-expanded={isMenuOpen}
          aria-controls="section-tabs"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
