import { SignInScreen } from "@/features/auth";
import type { SignInPageProps } from "../../types/props";

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { problem } = await searchParams;

  return <SignInScreen problemCode={typeof problem === "string" ? problem : undefined} />;
}
