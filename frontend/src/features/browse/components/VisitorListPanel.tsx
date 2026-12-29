import { ButtonLink } from "@/shared/components/ui/ButtonLink";
import { APP_ROUTES } from "@/shared/constants/appRoutes";

const _INVITATIONS = [
  { title: "Start your list", text: "It is free, and we keep it for you on every device.", action: "Sign up free" },
  { title: "Pick up where you stopped", text: "We remember your place in every film and episode.", action: "Log in" },
];

export function VisitorListPanel() {
  return (
    <div className="flex flex-col gap-2.5">
      <h2 className="px-3 pt-2 pb-1 text-lg font-extrabold">My list</h2>
      {_INVITATIONS.map((invitation) => (
        <div key={invitation.title} className="rounded-xl bg-tile p-4.5">
          <b className="block text-base">{invitation.title}</b>
          <p className="mt-1.5 mb-4 text-sm text-soft">{invitation.text}</p>
          <ButtonLink href={APP_ROUTES.signIn} size="sm">
            {invitation.action}
          </ButtonLink>
        </div>
      ))}
    </div>
  );
}
