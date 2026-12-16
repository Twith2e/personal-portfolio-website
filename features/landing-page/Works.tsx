"use client";

import { selectedWorks } from "@/lib/data";
import WorkCard from "./WorkCard";
import SectionHeader from "./SectionHeader";
import Reveal from "@/components/ui/Reveal";

const Works = () => {
  return (
    <div className="px-3 lg:px-35 pt-24" id="projects">
      <SectionHeader
        label="SELECTED WORKS"
        title="The starting lineup"
        index="02"
        description="Five projects, ordered like a game: opening, middlegame, endgame, the one that won me man of the match, and a fresh one in extra time."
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
};

export default Works;
