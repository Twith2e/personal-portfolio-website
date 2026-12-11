"use client";

import { experience } from "@/lib/data";
import ExperienceSheet from "./ExperienceSheet";
import SectionHeader from "./SectionHeader";
import Reveal from "@/components/ui/Reveal";

const Experience = () => {
  return (
    <div className="px-3 lg:px-35 pt-24">
      <SectionHeader
        id="experience"
        label="EXPERIENCE"
        title="Transfer history"
        index="04"
        description="Clubs I've played for, newest first. No loan deals, no controversial exits"
      />
      <div className="max-w-4xl space-y-12">
        {[...experience].reverse().map((xp, i) => (
          <Reveal key={xp.id} from="left" delay={i * 100}>
            <ExperienceSheet {...xp} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default Experience;
