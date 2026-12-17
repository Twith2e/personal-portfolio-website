import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AllProjects from "@/features/projects/AllProjects";
import { getCurrentYear } from "@/lib/year";

export const metadata: Metadata = {
  title: "Projects · Abdulbasit Adebajo",
  description: "Every project I've built, from banking backends to a crochet store.",
};

export default async function ProjectsPage() {
  const year = await getCurrentYear();

  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full px-3 pt-3 sm:pt-4">
        <Navbar />
      </header>
      <main className="pt-24 pb-14" id="top">
        <AllProjects />
      </main>
      <footer className="pt-24">
        <Footer year={year} />
      </footer>
    </>
  );
}
