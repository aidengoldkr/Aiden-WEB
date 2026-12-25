import styles from "./page.module.css";
import Hero from "./components/Hero";
import Hello from "./components/Hello";
import Journey from "./components/Journey";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Elsewhere from "./components/Elsewhere";
import Footer from "./components/Footer";

// Global widgets
import TopBar from "./components/widgets/TopBar";
import ScrollReveal from "./components/widgets/ScrollReveal";

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Global Overlays */}
      <TopBar />
      <ScrollReveal />

      {/* Main sections */}
      <Hero />
      <Hello />
      <Journey />
      <Education />
      <Projects />
      <Elsewhere />
      <Footer />
    </div>
  );
}
