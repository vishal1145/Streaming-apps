import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/shared/lib/notify";
import { fetchSettings, saveSettings } from "../api/settingsApi";

const _SETTINGS_KEY = ["settings"] as const;

export function useSettings() {
  return useQuery({ queryKey: _SETTINGS_KEY, queryFn: fetchSettings });
}

export function useSaveSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveSettings,
    onSuccess() {
      notify.success("Settings saved");
      return queryClient.invalidateQueries({ queryKey: _SETTINGS_KEY });
    },
    onError: (error) => notify.fromError(error),
  });
}
