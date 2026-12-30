import { RequireGuest, SignInScreen } from "@/features/auth";
import { readSafeNextPath } from "@/shared/lib/readSafeNextPath";
import type { SignInPageProps } from "../../types/props";

function _firstValue(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : value?.[0];
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { problem, next } = await searchParams;
  const nextPath = readSafeNextPath(_firstValue(next));

  return (
    <RequireGuest leaveTo={nextPath}>
      <SignInScreen problemCode={_firstValue(problem)} nextPath={nextPath} />
    </RequireGuest>
  );
}
