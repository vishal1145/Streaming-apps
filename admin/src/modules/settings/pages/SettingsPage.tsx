import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { SettingsForm } from "../components/SettingsForm";
import { useSettings } from "../queries/useSettings";

export function SettingsPage() {
  const settingsQuery = useSettings();

  return (
    <PageColumns>
      <PageHeader title="Settings" description="These apply to the whole viewer app as soon as you save." />
      <QueryStateView query={settingsQuery}>{(settings) => <SettingsForm settings={settings} />}</QueryStateView>
    </PageColumns>
  );
}
