"use client";

import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { selectedWorks } from "@/lib/data";
import WorkCard from "./WorkCard";
import SectionHeader from "./SectionHeader";
import Reveal from "@/components/ui/Reveal";

// How many projects get a card on the landing page; the rest live on /projects.
const FEATURED_COUNT = 4;

const Works = () => {
  const featured = selectedWorks.slice(0, FEATURED_COUNT);
  const benchCount = selectedWorks.length - featured.length;

  return (
    <div className="px-3 lg:px-35 pt-24" id="projects">
      <SectionHeader
        label="SELECTED WORKS"
        title="The starting lineup"
        index="02"
        description="The opening, the middlegame, the endgame and the man of the match. The rest of the squad is on the bench, warmed up and ready."
      />
      <div className="space-y-8">
        {featured.map((work, i) => (
          <Reveal key={work.id}>
            <WorkCard {...work} index={i} />
          </Reveal>
        ))}
      </div>
      {benchCount > 0 && (
        <Reveal className="mt-10 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 font-medium shadow-(--shadow-card) transition hover:-translate-y-0.5 hover:border-foreground hover:shadow-(--shadow-card-hover)"
          >
            View all {selectedWorks.length} projects
            <span className="font-mono text-sm text-muted">+{benchCount} on the bench</span>
            <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </div>
  );
};

export default Works;
