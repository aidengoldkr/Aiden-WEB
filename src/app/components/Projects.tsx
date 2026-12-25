"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Projects.module.css";
import projectsDataKo from "../data/projects.json";
import projectsDataEn from "../data/projects_en.json";
import { useLanguage } from "../context/LanguageContext";

type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /* shown whole at its own ratio, served as is so small text stays sharp */
  diagram?: boolean;
};

type Project = {
  name: string;
  description: string;
  points?: { label: string; text: string }[];
  tags: string[];
  url: string | null;
  images: ProjectImage[];
};

function Photo({ image, sizes }: { image: ProjectImage; sizes: string }) {
  return (
    <div className={styles.photo}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        unoptimized={image.diagram}
        className={styles.photoImage}
      />
    </div>
  );
}

export default function Projects() {
  const { language } = useLanguage();
  const projectsData: Project[] =
    language === "ko" ? projectsDataKo : projectsDataEn;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState<number | "auto">("auto");
  const [translateX, setTranslateX] = useState(0);

  // Drive horizontal travel from the actual rendered track width so the pinned
  // scroll length follows the current project count and card width.
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let maxX = 0;
    let sectionTop = 0;
    let frame = 0;
    const wheelTickPause = 240;
    const startPause = wheelTickPause;
    const endPause = wheelTickPause;

    const update = () => {
      if (maxX <= 0) {
        setTranslateX(0);
        return;
      }
      const currentScroll = window.scrollY - sectionTop;
      const horizontalScroll = currentScroll - startPause;
      const scrolled = Math.min(Math.max(horizontalScroll, 0), maxX);

      setTranslateX(-scrolled);
    };

    const measure = () => {
      const isMobile = window.innerWidth <= 768;
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;

      if (isMobile) {
        // mobile fallback: plain vertical list, no pinning / translate
        maxX = 0;
        setSectionHeight("auto");
        setTranslateX(0);
        return;
      }

      maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      if (maxX <= 0) {
        setSectionHeight(window.innerHeight);
        setTranslateX(0);
        return;
      }
      // extra scroll distance == horizontal travel + start/end buffers → pinned section length
      setSectionHeight(window.innerHeight + maxX + startPause + endPause);
      update();
    };

    const scheduleMeasure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    // re-measure after layout settles (fonts / reflow)
    const raf = requestAnimationFrame(measure);
    const resizeObserver = new ResizeObserver(scheduleMeasure);

    resizeObserver.observe(track);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", scheduleMeasure);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", scheduleMeasure);
    };
  }, [projectsData.length]);

  return (
    <section
      ref={sectionRef}
      className={styles.projects}
      id="projects"
      style={{ height: sectionHeight }}
    >
      <div className={styles.sticky}>
        <div className={styles.header}>
          <h3 className={styles.groupTitle} data-reveal="soft">SELECTED PROJECTS</h3>
          <h2 className={styles.title} data-reveal data-reveal-delay="80">Building products from ideas.</h2>
          <p className={styles.subtitle} data-reveal data-reveal-delay="140">
            {language === "ko"
              ? "문제를 정의하고, 서비스로 구현한 대표 프로젝트."
              : "Key projects where I defined problems and built services."}
          </p>
        </div>

        <div className={styles.trackViewport}>
          <div
            ref={trackRef}
            className={styles.track}
            style={{ transform: `translate3d(${translateX}px, 0, 0)` }}
          >
            {projectsData.map((p, index) => {
              const revealProps = {
                "data-reveal": "card",
                "data-reveal-delay": String(index * 90),
              };
              const content = (
                <>
                  <span className={styles.cardNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div
                    className={`${styles.cardText} ${
                      p.points ? styles.cardTextCompact : ""
                    }`}
                  >
                    <h4 className={styles.projectName}>{p.name}</h4>
                    <p className={styles.projectDescription}>{p.description}</p>
                    {p.points && (
                      <ul className={styles.pointList}>
                        {p.points.map((point) => (
                          <li key={point.label}>
                            <strong>{point.label}</strong> {point.text}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className={styles.tagList}>
                      {p.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`${styles.cardPreview} ${
                      p.images.length > 1 ? styles.cardPreviewGrid : ""
                    } ${p.images[0].diagram ? styles.cardPreviewDiagram : ""}`}
                  >
                    {p.images.map((image, imageIndex) => (
                      <Photo
                        key={image.src}
                        image={image}
                        sizes={
                          imageIndex === 0
                            ? "(max-width: 768px) 90vw, 560px"
                            : "(max-width: 768px) 45vw, 280px"
                        }
                      />
                    ))}
                  </div>
                </>
              );

              return p.url ? (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.card} ${styles.cardLink}`}
                  {...revealProps}
                >
                  {content}
                </a>
              ) : (
                <article key={p.name} className={styles.card} {...revealProps}>
                  {content}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
