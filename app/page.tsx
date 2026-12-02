import Login from "@/components/Login";

export default async function Home({ searchParams }: PageProps<"/">) {
  const { error } = await searchParams;

  let message = "";
  if (error === "cancelled") message = "Login was cancelled.";
  else if (error === "expired") message = "Session expired, please log in again.";
  else if (error) message = "Something went wrong, please try again.";

  return <Login message={message} />;
}
