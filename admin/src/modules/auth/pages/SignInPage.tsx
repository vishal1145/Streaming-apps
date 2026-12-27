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
    <main className="app-backdrop grid min-h-full place-items-center p-6">
      <div className="surface-card w-full max-w-sm p-7">
        <img src="/kissa-app-icon.svg" alt="" className="mb-5 size-11 rounded-xl" />
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">Kissa Originals Admin</h1>
        <p className="mt-1 mb-6 text-sm text-zinc-500">Sign in with the code we email you.</p>
        {renderStep()}
      </div>
    </main>
  );
}
