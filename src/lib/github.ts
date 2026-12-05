import { PROJECTS, type Project } from "@/data/portfolio";

interface GitHubRepoResponse {
  name?: string;
  description?: string | null;
  html_url?: string;
  language?: string | null;
  updated_at?: string;
}

const GITHUB_OWNER = "vgiridhar07-boop";
const REQUEST_TIMEOUT_MS = 3500;

async function fetchRepoMetadata(repoName: string): Promise<{
  repo?: GitHubRepoResponse;
  languages?: string[];
}> {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "giridhar-portfolio-nextjs",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [repoRes, langRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${GITHUB_OWNER}/${repoName}`, {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      }),
      fetch(
        `https://api.github.com/repos/${GITHUB_OWNER}/${repoName}/languages`,
        {
          headers,
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        }
      ),
    ]);

    if (!repoRes.ok) {
      return {};
    }

    const repo = (await repoRes.json()) as GitHubRepoResponse;
    let languages: string[] | undefined;

    if (langRes.ok) {
      const langMap = (await langRes.json()) as Record<string, number>;
      languages = Object.keys(langMap).slice(0, 4);
    }

    return { repo, languages };
  } catch {
    return {};
  }
}

/**
 * Fetches live repository metadata from GitHub as the source of truth,
 * gracefully falling back to verified local project data on rate limits or offline failures.
 */
export async function getEnrichedProjects(): Promise<{
  projects: Project[];
  liveSynced: boolean;
}> {
  const results = await Promise.all(
    PROJECTS.map(async (project) => {
      const { repo, languages } = await fetchRepoMetadata(project.repoName);

      if (!repo) {
        return { project, synced: false };
      }

      return {
        synced: true,
        project: {
          ...project,
          githubUrl: repo.html_url || project.githubUrl,
          primaryLanguage: repo.language || project.primaryLanguage,
          languages: languages?.length ? languages : project.languages,
          updatedAt: repo.updated_at || project.updatedAt,
        },
      };
    })
  );

  const liveSynced = results.some((r) => r.synced);
  return {
    projects: results.map((r) => r.project),
    liveSynced,
  };
}
