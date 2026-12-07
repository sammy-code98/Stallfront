import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAtom } from "jotai";
import { Navigate, useNavigate } from "react-router";
import { authApi } from "@/api/endpoints";
import { primeSession } from "@/api/queries";
import CodeStep from "@/components/CodeStep";
import { signupAtom } from "@/store/auth.atom";
import { AuthRoutes } from "@/types/routes";

export default function ConfirmEmailPage() {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [pending, setPending] = useAtom(signupAtom);

  // Set once the code is accepted, so clearing the flow state doesn't
  // trigger the "start again" redirect below while we navigate away.
  const [isDone, setDone] = useState(false);

  if (isDone) return null;
  if (!pending) return <Navigate to={AuthRoutes.createAccount} replace />;

  return (
    <CodeStep
      title="Confirm your email"
      email={pending.email}
      demoCode={pending.demoCode}
      submitLabel="Confirm email"
      onVerify={async (code) => {
        const session = await authApi.verifyEmail({
          email: pending.email,
          code,
        });
        primeSession(client, session);
        setDone(true);
        setPending(null);
        navigate(AuthRoutes.accountType, { replace: true });
      }}
      onResend={async () =>
        setPending(await authApi.resendEmailCode({ email: pending.email }))
      }
    />
  );
}
