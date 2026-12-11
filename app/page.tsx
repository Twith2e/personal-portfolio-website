import Navbar from "@/components/layout/Navbar";
import Hero from "@/features/landing-page/Hero";
import Skills from "@/features/landing-page/Skills";
import Strip from "@/features/landing-page/Strip";
import Works from "@/features/landing-page/Works";
import Experience from "@/features/landing-page/Experience";
import GithubActivity from "@/features/landing-page/GithubActivity";
import SideQuests from "@/features/landing-page/SideQuests";
import Contact from "@/features/landing-page/Contact";
import Footer from "@/components/layout/Footer";
import { getCurrentYear } from "@/lib/year";

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full px-3 pt-3 sm:pt-4">
        <Navbar />
      </header>
      <main className="pt-24 pb-14" id="top">
        <Hero />
        <Strip />
        <Works />
        <Skills />
        <Experience />
        <GithubActivity />
        <SideQuests />
        <Contact />
      </main>
      <footer>
        <Footer year={year} />
      </footer>
    </>
  );
}
