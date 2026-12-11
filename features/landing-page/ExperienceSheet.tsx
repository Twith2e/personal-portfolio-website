import { Experience } from "@/lib/types";

const ExperienceSheet = ({
  start_date,
  end_date,
  location,
  role,
  company,
  contribution,
  witty_desc,
}: Experience) => {
  return (
    <article className="group relative border-l border-line pl-8 transition-colors duration-500 hover:border-foreground/50 md:pl-12">
      <span className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-line ring-4 ring-background transition-colors duration-500 group-hover:bg-accent" />
      <div className="mb-4 flex flex-col justify-between gap-1 md:flex-row md:items-baseline">
        <h4 className="text-xl font-bold transition-transform duration-300 group-hover:translate-x-2 md:text-2xl">
          {role} <span className="font-normal text-muted">@ {company}</span>
        </h4>
        <span className="font-mono text-sm text-accent-text md:whitespace-nowrap">
          {start_date} - {end_date}
        </span>
      </div>
      <p className="mb-5 font-mono text-xs text-muted">{location}</p>
      <p className="mb-5 italic">&quot;{witty_desc}&quot;</p>
      <ul className="space-y-3">
        {contribution.map((c) => (
          <li key={c.id} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="mt-0.5 text-accent-text">/</span>
            {c.text}
          </li>
        ))}
      </ul>
    </article>
  );
};

export default ExperienceSheet;
