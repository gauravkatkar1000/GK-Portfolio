import type { Metadata } from "next";
import "./theme.css";
import Navbar from "@/components/older/Navbar";
import Hero from "@/components/older/Hero";
import About from "@/components/older/About";
import Skills from "@/components/older/Skills";
import Experience from "@/components/older/Experience";
import Projects from "@/components/older/Projects";
import Contact from "@/components/older/Contact";
import Footer from "@/components/older/Footer";
import Motion from "@/components/Motion";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function Older() {
  return (
    <Motion>
    <main className="older" style={{ background: "var(--bg)" }}>
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </main>
    </Motion>
  );
}
