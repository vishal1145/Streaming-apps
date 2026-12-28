import { RequireGuest, SignInScreen } from "@/features/auth";
import { readSafeNextPath } from "@/shared/lib/readSafeNextPath";
import type { SignInPageProps } from "../../types/props";

function _firstValue(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" ? value : value?.[0];
}

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { problem, next } = await searchParams;

  return (
    <RequireGuest leaveTo={readSafeNextPath(_firstValue(next))}>
      <SignInScreen problemCode={_firstValue(problem)} />
    </RequireGuest>
  );
}
