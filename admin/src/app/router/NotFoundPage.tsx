import { PageMessage } from "@/shared/components/feedback/PageMessage";

export function NotFoundPage() {
  return (
    <main className="app-backdrop grid min-h-full place-items-center p-6">
      <PageMessage text="This page could not be found." />
    </main>
  );
}
