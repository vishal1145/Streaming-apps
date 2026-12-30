import type { ReactNode } from "react";

export type RootLayoutProps = Readonly<{ children: ReactNode }>;

export type ProvidersProps = Readonly<{ children: ReactNode }>;

export type ErrorPageProps = Readonly<{ error: Error & { digest?: string }; reset: () => void }>;

export type SignInPageProps = Readonly<{ searchParams: Promise<Record<string, string | string[] | undefined>> }>;

export type WatchPageProps = Readonly<{ params: Promise<{ filmSlug: string }> }>;

export type TopBarProps = Readonly<{ search: ReactNode }>;

export type PhoneTabsProps = Readonly<{ onOpenList?: () => void }>;

export type RailLinkProps = Readonly<{ href: string; name: string; isCurrent?: boolean; children: ReactNode }>;
