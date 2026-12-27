import type { ReactNode } from "react";

export type RootLayoutProps = Readonly<{ children: ReactNode }>;

export type ProvidersProps = Readonly<{ children: ReactNode }>;

export type ErrorPageProps = Readonly<{ error: Error & { digest?: string }; reset: () => void }>;

export type SignInPageProps = Readonly<{ searchParams: Promise<Record<string, string | string[] | undefined>> }>;
