import { PageMessage } from "@/shared/components/feedback/PageMessage";
import { PageHeader } from "@/shared/components/layout/PageHeader";

export function DashboardPage() {
  return (
    <section className="flex flex-col gap-6">
      <PageHeader title="Dashboard" description="Views, watch time and the processing queue will appear here." />
      <PageMessage text="Nothing to show yet." />
    </section>
  );
}
