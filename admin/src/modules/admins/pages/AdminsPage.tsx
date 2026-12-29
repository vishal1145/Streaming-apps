import { QueryStateView } from "@/shared/components/feedback/QueryStateView";
import { PlusIcon } from "@/shared/components/icons/commonIcons";
import { PageColumns } from "@/shared/components/layout/PageColumns";
import { PageHeader } from "@/shared/components/layout/PageHeader";
import { Button } from "@/shared/components/ui/Button";
import { useDisclosure } from "@/shared/hooks/useDisclosure";
import { AdminTable } from "../components/AdminTable";
import { InviteDialog } from "../components/InviteDialog";
import { useAdmins } from "../queries/useAdmins";

export function AdminsPage() {
  const adminsQuery = useAdmins();
  const invite = useDisclosure();

  return (
    <PageColumns>
      <PageHeader
        title="Admins"
        description="Admins look after content and comments. Super admins also manage admins and settings."
        actions={
          <Button type="button" tone="solid" onClick={invite.open}>
            <PlusIcon className="size-4.5" />
            Invite an admin
          </Button>
        }
      />
      <QueryStateView query={adminsQuery}>{(admins) => <AdminTable admins={admins} />}</QueryStateView>
      <InviteDialog isOpen={invite.isOpen} onClose={invite.close} />
    </PageColumns>
  );
}
