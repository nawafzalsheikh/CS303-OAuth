import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Profile from "@/components/Profile";
import { getAccessToken, getUser } from "@/lib/github";

export const dynamic = "force-dynamic";

// github redirects here after the user logs in
export default async function Callback({ searchParams }: PageProps<"/callback">) {
  const { code, state, error } = await searchParams;

  // user hit cancel on github
  if (error) {
    redirect("/?error=cancelled");
  }

  // make sure the state matches the one we saved
  const savedState = (await cookies()).get("oauth_state")?.value;
  if (typeof code !== "string" || !savedState || state !== savedState) {
    redirect("/?error=state");
  }

  // if the page is refreshed the code is already used so this fails
  const token = await getAccessToken(code);
  if (!token) {
    redirect("/?error=expired");
  }

  const user = await getUser(token);
  if (!user) {
    redirect("/?error=user");
  }

  return <Profile user={user} />;
}
