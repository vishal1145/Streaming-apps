import { Controller } from "react-hook-form";
import { Switch } from "@/shared/components/form/Switch";
import { Section } from "@/shared/components/layout/Section";
import type { SettingGroupProps } from "../types/settings";

export function SettingGroup({ title, settings, control, children }: SettingGroupProps) {
  return (
    <Section title={title} className="mt-9 first:mt-0">
      {settings.map((setting) => (
        <div key={setting.name} className="border-t border-line px-1 py-1.5">
          <Controller
            control={control}
            name={setting.name}
            render={({ field, fieldState }) => (
              <>
                <Switch
                  label={setting.label}
                  description={setting.description}
                  isOn={field.value}
                  onToggle={field.onChange}
                />
                {fieldState.error ? (
                  <p role="alert" className="pb-2 text-sm font-semibold text-bad">
                    {fieldState.error.message}
                  </p>
                ) : null}
              </>
            )}
          />
        </div>
      ))}
      {children}
    </Section>
  );
}
