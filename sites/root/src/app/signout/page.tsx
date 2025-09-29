import { signOut } from "@lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page() {
  const requestHeaders = await headers();
  await signOut({ headers: requestHeaders });
  redirect(requestHeaders.get("referer") || "/");
}
