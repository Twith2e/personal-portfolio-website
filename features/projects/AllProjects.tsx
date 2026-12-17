"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { selectedWorks } from "@/lib/data";
import WorkCard from "@/features/landing-page/WorkCard";
import SectionHeader from "@/features/landing-page/SectionHeader";
import Reveal from "@/components/ui/Reveal";

const AllProjects = () => (
  <div className="px-3 lg:px-35 pt-12">
    <Link
      href="/#projects"
      className="group mb-10 inline-flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-foreground"
    >
      <ArrowLeftIcon className="transition-transform group-hover:-translate-x-1" />
      Back to the pitch
    </Link>
    <SectionHeader
      label="ALL PROJECTS"
      title="The full squad"
      index={String(selectedWorks.length).padStart(2, "0")}
      description="Every project, ordered like a game: the opening, the middlegame, the endgame, and everyone who came off the bench."
    />
    <div className="space-y-8">
      {selectedWorks.map((work, i) => (
        <Reveal key={work.id}>
          <WorkCard {...work} index={i} />
        </Reveal>
      ))}
    </div>
  </div>
);

export default AllProjects;
