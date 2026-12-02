import { GitHubUser } from "@/types/GitHubUser";

// these only run on the server so the secret never goes to the browser

export function getLoginUrl(state: string) {
  const params = new URLSearchParams({
    client_id: process.env.GITHUB_CLIENT_ID!,
    redirect_uri: process.env.GITHUB_REDIRECT_URI!,
    scope: "read:user", // read only
    state: state,
  });

  return `https://github.com/login/oauth/authorize?${params}`;
}

// trade the code from github for an access token
export async function getAccessToken(code: string): Promise<string | null> {
  const res = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      redirect_uri: process.env.GITHUB_REDIRECT_URI,
      code: code,
    }),
    cache: "no-store",
  });

  const data = await res.json();
  return data.access_token ?? null;
}

// use the token to get the user's info
export async function getUser(token: string): Promise<GitHubUser | null> {
  const res = await fetch("https://api.github.com/user", {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}
