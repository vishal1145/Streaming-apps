import { useState } from "react";
import { Navigate } from "react-router";
import { useSessionStore } from "@/core/auth";
import { grantsAdminAccess } from "@/core/rbac";
import { APP_ROUTES } from "@/shared/constants/appRoutes";
import { CodeStep } from "../components/CodeStep";
import { EmailStep } from "../components/EmailStep";
import { NoAccessNotice } from "../components/NoAccessNotice";

export function SignInPage() {
  const user = useSessionStore((session) => session.user);
  const [email, setEmail] = useState<string | null>(null);

  if (user && grantsAdminAccess(user.role)) return <Navigate to={APP_ROUTES.dashboard} replace />;

  function renderStep() {
    if (user) return <NoAccessNotice />;
    if (email === null) return <EmailStep onCodeSent={setEmail} />;
    return <CodeStep email={email} onChangeEmail={() => setEmail(null)} />;
  }

  return (
    <main className="app-backdrop grid min-h-full text-strong place-items-center p-6">
      <div className="surface-card w-full max-w-sm p-7">
        <img src="/kissa-app-icon.svg" alt="" className="mb-5 size-11 rounded-xl" />
        <h1 className="font-display text-4xl uppercase">Kissa Studio</h1>
        <p className="mt-1 mb-6 text-soft">Sign in with the code we email you. There is no password.</p>
        {renderStep()}
      </div>
    </main>
  );
}
