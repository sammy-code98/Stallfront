import { useAtom } from "jotai";
import { Navigate, useNavigate } from "react-router";
import { authApi } from "@/api/endpoints";
import CodeStep from "@/components/CodeStep";
import { passwordResetAtom } from "@/store/auth.atom";
import { OtherAuthRoutes } from "@/types/routes";

export default function VerifyEmailPassword() {
  const navigate = useNavigate();
  const [pending, setPending] = useAtom(passwordResetAtom);

  if (!pending) return <Navigate to={OtherAuthRoutes.forgotPassword} replace />;

  return (
    <CodeStep
      title="Check your email"
      email={pending.email}
      demoCode={pending.demoCode}
      submitLabel="Continue"
      onVerify={async (code) => {
        const { resetToken } = await authApi.verifyResetCode({
          email: pending.email,
          code,
        });
        setPending({ ...pending, resetToken });
        navigate(OtherAuthRoutes.newPassword, { replace: true });
      }}
      onResend={async () =>
        setPending(await authApi.forgotPassword({ email: pending.email }))
      }
    />
  );
}
