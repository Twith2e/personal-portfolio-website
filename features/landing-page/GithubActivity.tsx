import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import {
  GITHUB_USERNAME,
  getGithubActivity,
  type ContributionLevel,
} from "@/lib/github";
import SectionHeader from "./SectionHeader";

const LEVEL_CLASS: Record<ContributionLevel, string> = {
  NONE: "bg-line/50",
  FIRST_QUARTILE: "bg-accent/30",
  SECOND_QUARTILE: "bg-accent/55",
  THIRD_QUARTILE: "bg-accent/80",
  FOURTH_QUARTILE: "bg-accent",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const Stat = ({ label, value }: { label: string; value: number | string }) => (
  <div className="rounded-xl border border-line bg-background px-4 py-3">
    <p className="text-2xl font-bold tracking-tight">{value}</p>
    <p className="font-mono text-xs text-muted">{label}</p>
  </div>
);

const GithubActivity = async () => {
  const data = await getGithubActivity();
  const profileUrl = `https://github.com/${GITHUB_USERNAME}`;

  return (
    <div className="px-3 lg:px-35 pt-24" id="github">
      <SectionHeader
        label="GITHUB"
        title="Training ground"
        index="05"
        description="Where the reps happen. Every square is a day on the pitch."
      />

      <div className="rounded-2xl border border-line bg-surface p-5 shadow-(--shadow-card) sm:p-6 lg:p-8">
        {data ? (
          <>
            <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-4xl font-bold tracking-tight md:text-5xl">
                  {data.total.toLocaleString()}
                </p>
                <p className="font-mono text-sm text-muted">
                  contributions in the last year
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat label="current streak" value={`${data.currentStreak}d`} />
                <Stat label="longest streak" value={`${data.longestStreak}d`} />
                <Stat label="public repos" value={data.publicRepos} />
                <Stat label="followers" value={data.followers} />
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="w-max">
                <div className="mb-1.5 flex gap-[3px] font-mono text-[10px] text-muted">
                  {data.weeks.map((week, i) => {
                    const first = week.contributionDays[0];
                    const month = first ? new Date(first.date).getUTCMonth() : -1;
                    const prev = data.weeks[i - 1]?.contributionDays[0];
                    const prevMonth = prev ? new Date(prev.date).getUTCMonth() : -1;
                    return (
                      <span key={i} className="w-[11px] overflow-visible whitespace-nowrap">
                        {i > 0 && month !== prevMonth ? MONTHS[month] : ""}
                      </span>
                    );
                  })}
                </div>
                <div className="flex gap-[3px]" role="img" aria-label={`${data.total} GitHub contributions in the last year`}>
                  {data.weeks.map((week, i) => (
                    <div key={i} className="flex flex-col gap-[3px]">
                      {week.contributionDays.map((day) => (
                        <span
                          key={day.date}
                          title={`${day.contributionCount} contribution${day.contributionCount === 1 ? "" : "s"} on ${day.date}`}
                          className={`size-[11px] rounded-[3px] transition-transform hover:scale-150 ${LEVEL_CLASS[day.contributionLevel]}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 border-b border-transparent pb-0.5 transition-colors hover:border-foreground hover:text-foreground"
              >
                @{GITHUB_USERNAME}
                <ArrowUpRightIcon className="transition group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {(Object.keys(LEVEL_CLASS) as ContributionLevel[]).map((l) => (
                  <span key={l} className={`size-[11px] rounded-[3px] ${LEVEL_CLASS[l]}`} />
                ))}
                <span>More</span>
              </div>
            </div>
          </>
        ) : (
          <p className="text-muted">
            Activity is warming up on the sidelines.{" "}
            <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="text-accent-text underline underline-offset-4">
              See it on GitHub
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
};

export default GithubActivity;
