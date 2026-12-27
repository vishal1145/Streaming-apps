import { useMutation } from "@tanstack/react-query";
import { signOut } from "@/core/auth";
import { Button } from "@/shared/components/ui/Button";

export function NoAccessNotice() {
  const signOutAction = useMutation({ mutationFn: signOut });

  return (
    <div className="flex flex-col gap-5">
      <p role="alert" className="text-sm text-zinc-600 dark:text-zinc-400">
        This account does not have access to the admin console.
      </p>
      <Button
        type="button"
        tone="neutral"
        isFullWidth
        isBusy={signOutAction.isPending}
        onClick={() => signOutAction.mutate()}
      >
        Sign out
      </Button>
    </div>
  );
}
