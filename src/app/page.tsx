import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import ResumeSection from '@/components/ResumeSection';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <ResumeSection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
