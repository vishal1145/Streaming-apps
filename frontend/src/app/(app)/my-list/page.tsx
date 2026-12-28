import { RequireAccount } from "@/features/auth";
import { PageMessage } from "@/shared/components/feedback/PageMessage";

export default function MyListPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 pt-10">
      <h1 className="font-display text-5xl uppercase">My list</h1>
      <RequireAccount>
        <PageMessage text="Films you add will appear here." />
      </RequireAccount>
    </main>
  );
}
