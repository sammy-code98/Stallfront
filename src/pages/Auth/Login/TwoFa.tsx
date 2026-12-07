import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAtom } from "jotai";
import { Navigate, useNavigate } from "react-router";
import { authApi } from "@/api/endpoints";
import { primeSession } from "@/api/queries";
import CodeStep from "@/components/CodeStep";
import { loginChallengeAtom } from "@/store/auth.atom";
import { AuthRoutes, dashboardRoutes } from "@/types/routes";

export default function TwoFaPage() {
  const client = useQueryClient();
  const navigate = useNavigate();
  const [challenge, setChallenge] = useAtom(loginChallengeAtom);

  // Set once the code is accepted, so clearing the flow state doesn't
  // trigger the "start again" redirect below while we navigate away.
  const [isDone, setDone] = useState(false);

  if (isDone) return null;
  if (!challenge) return <Navigate to={AuthRoutes.logIn} replace />;

  return (
    <CodeStep
      title="Check your email"
      email={challenge.email}
      demoCode={challenge.demoCode}
      submitLabel="Log in"
      onVerify={async (code) => {
        const session = await authApi.verifyLogin({
          challengeId: challenge.challengeId,
          code,
        });
        primeSession(client, session);
        setDone(true);
        setChallenge(null);
        // The dashboard's guard forwards sellers who haven't finished setup.
        navigate(dashboardRoutes.home, { replace: true });
      }}
      onResend={async () =>
        setChallenge(
          await authApi.resendLoginCode({ challengeId: challenge.challengeId }),
        )
      }
    />
  );
}
