import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { changeRole, fetchAdmins, inviteAdmin, removeAdmin } from "../api/adminsApi";

const _ADMINS_KEY = ["admins"] as const;

export function useAdmins() {
  return useQuery({ queryKey: _ADMINS_KEY, queryFn: fetchAdmins });
}

export function useAdminActions() {
  const queryClient = useQueryClient();

  const afterChange = {
    onSuccess: () => queryClient.invalidateQueries({ queryKey: _ADMINS_KEY }),
    onError: (error: Error) => notify.fromError(error),
  };

  return {
    invite: useMutation({ mutationFn: inviteAdmin, ...afterChange }),
    changeRole: useMutation({ mutationFn: changeRole, ...afterChange }),
    remove: useMutation({ mutationFn: removeAdmin, ...afterChange }),
  };
}
