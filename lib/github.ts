import { cacheLife } from "next/cache";

export const GITHUB_USERNAME = "Twith2e";

export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export type ContributionDay = {
  date: string;
  contributionCount: number;
  contributionLevel: ContributionLevel;
};

export type GithubActivity = {
  total: number;
  weeks: Array<{ contributionDays: ContributionDay[] }>;
  publicRepos: number;
  followers: number;
  currentStreak: number;
  longestStreak: number;
};

const QUERY = `
  query ($login: String!) {
    user(login: $login) {
      followers { totalCount }
      repositories(ownerAffiliations: OWNER, privacy: PUBLIC) { totalCount }
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`;

function computeStreaks(days: ContributionDay[]) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.contributionCount > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  // Current streak: count back from the latest day; an empty "today" doesn't break it.
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].contributionCount === 0) i--;
  for (; i >= 0 && days[i].contributionCount > 0; i--) current++;

  return { current, longest };
}

export async function getGithubActivity(): Promise<GithubActivity | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USERNAME } }),
    });
    if (!res.ok) return null;

    const json = await res.json();
    const user = json?.data?.user;
    if (!user) return null;

    const calendar = user.contributionsCollection.contributionCalendar;
    const weeks: GithubActivity["weeks"] = calendar.weeks;
    const { current, longest } = computeStreaks(
      weeks.flatMap((w) => w.contributionDays),
    );

    return {
      total: calendar.totalContributions,
      weeks,
      publicRepos: user.repositories.totalCount,
      followers: user.followers.totalCount,
      currentStreak: current,
      longestStreak: longest,
    };
  } catch {
    return null;
  }
}
