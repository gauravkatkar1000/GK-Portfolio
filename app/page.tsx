import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects, { Featured } from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <Motion>
    <main style={{ background: "var(--bg)" }}>
      <Navbar />
      <Hero />
      <Featured />
      <Experience />
      <Projects />
      <About />
      <Skills />
      <Contact />
      <Footer />
    </main>
    </Motion>
  );
}
