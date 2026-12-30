interface GitHubCommitResult {
  ok: boolean;
  status: number;
  message: string;
  commitSha?: string;
  commitUrl?: string;
  conflict?: boolean;
}

export async function commitPortfolioToGitHub(
  contentJson: string,
  commitMessage = "chore(portfolio): update data/portfolio.json via /admin"
): Promise<GitHubCommitResult> {
  const token = process.env.GITHUB_TOKEN;
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  const branch = process.env.GITHUB_BRANCH || "main";

  if (!token || !owner || !repo) {
    return {
      ok: false,
      status: 400,
      message:
        "GitHub environment variables (GITHUB_TOKEN, GITHUB_OWNER, GITHUB_REPO) are not fully configured.",
    };
  }

  const filePath = "data/portfolio.json";
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(
    owner
  )}/${encodeURIComponent(repo)}/contents/${filePath}`;

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json",
  };

  // Fetch existing file SHA if it exists
  let currentSha: string | undefined;
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    method: "GET",
    headers,
    cache: "no-store",
  });

  if (getRes.status === 200) {
    const fileInfo = (await getRes.json()) as { sha?: string };
    currentSha = fileInfo.sha;
  } else if (getRes.status !== 404) {
    const errBody = await getRes.text();
    return {
      ok: false,
      status: getRes.status,
      message: `GitHub lookup failed (${getRes.status}): ${errBody.slice(0, 240)}`,
    };
  }

  const encoded = Buffer.from(contentJson, "utf8").toString("base64");

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: encoded,
      branch,
      ...(currentSha ? { sha: currentSha } : {}),
    }),
  });

  if (putRes.status === 409) {
    return {
      ok: false,
      status: 409,
      conflict: true,
      message:
        "SHA conflict: data/portfolio.json changed on GitHub while you were editing. Refresh remote state or retry commit.",
    };
  }

  if (!putRes.ok) {
    const errBody = await putRes.text();
    return {
      ok: false,
      status: putRes.status,
      message: `GitHub commit failed (${putRes.status}): ${errBody.slice(0, 240)}`,
    };
  }

  const result = (await putRes.json()) as {
    commit?: { sha?: string; html_url?: string };
  };

  return {
    ok: true,
    status: 200,
    message: "Committed data/portfolio.json to GitHub.",
    commitSha: result.commit?.sha,
    commitUrl: result.commit?.html_url,
  };
}

export interface VercelDeploymentSummary {
  uid: string;
  name: string;
  url: string;
  state: string;
  createdAt: number;
  target?: string;
}

export async function getVercelStatus(): Promise<{
  ok: boolean;
  configured: boolean;
  projectId?: string;
  deployments: VercelDeploymentSummary[];
  message?: string;
}> {
  const token = process.env.VERCEL_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;

  if (!token) {
    return {
      ok: false,
      configured: false,
      deployments: [],
      message: "VERCEL_TOKEN is not configured on the server.",
    };
  }

  const query = projectId
    ? `projectId=${encodeURIComponent(projectId)}&limit=5`
    : "limit=5";

  const res = await fetch(`https://api.vercel.com/v6/deployments?${query}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    return {
      ok: false,
      configured: true,
      projectId,
      deployments: [],
      message: `Vercel API error (${res.status}): ${text.slice(0, 200)}`,
    };
  }

  const data = (await res.json()) as {
    deployments?: Array<{
      uid: string;
      name: string;
      url: string;
      state?: string;
      readyState?: string;
      createdAt: number;
      target?: string;
    }>;
  };

  const deployments: VercelDeploymentSummary[] = (data.deployments ?? []).map(
    (d) => ({
      uid: d.uid,
      name: d.name,
      url: d.url,
      state: d.readyState ?? d.state ?? "UNKNOWN",
      createdAt: d.createdAt,
      target: d.target,
    })
  );

  return {
    ok: true,
    configured: true,
    projectId,
    deployments,
  };
}
