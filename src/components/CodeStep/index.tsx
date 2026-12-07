import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, InputOtp } from "@heroui/react";
import { errorMessage } from "@/utils/errors";

const RESEND_AFTER_S = 30;

type CodeStepProps = {
  title: string;
  email: string;
  /** The code the mock API "sent". Shown on screen because no email is. */
  demoCode: string;
  submitLabel: string;
  onVerify: (code: string) => Promise<unknown>;
  onResend: () => Promise<unknown>;
};

/** The shared "enter the 4-digit code" step used by sign-up, login and
 *  password reset. */
export default function CodeStep(props: CodeStepProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isVerifying, setVerifying] = useState(false);
  const [isResending, setResending] = useState(false);
  const [wait, setWait] = useState(RESEND_AFTER_S);
  const busy = useRef(false);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const verify = async (value: string) => {
    if (value.length !== 4) {
      setError("Enter all 4 digits.");
      return;
    }
    if (busy.current) return;
    busy.current = true;
    setError(null);
    setVerifying(true);
    try {
      await props.onVerify(value);
    } catch (err) {
      setError(errorMessage(err));
      setCode("");
      setVerifying(false);
      busy.current = false;
    }
  };

  const resend = async () => {
    setResending(true);
    setError(null);
    try {
      await props.onResend();
      setCode("");
      setWait(RESEND_AFTER_S);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setResending(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void verify(code);
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-2">
        <h1 className="text-balance text-3xl font-semibold tracking-tight text-brand-black">
          {props.title}
        </h1>
        <p className="text-pretty text-brand-grey">
          Enter the 4-digit code we sent to{" "}
          <span className="font-medium text-brand-black">{props.email}</span>.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 rounded-lg bg-brand-primary-300 px-4 py-3">
        <p className="text-sm text-brand-black">
          <span className="text-brand-grey">Demo: no email is sent. Code </span>
          <span className="font-semibold tabular-nums tracking-[0.2em]">
            {props.demoCode}
          </span>
        </p>
        <button
          type="button"
          className="rounded text-sm font-semibold text-brand-black underline underline-offset-4 hover:no-underline"
          onClick={() => {
            setCode(props.demoCode);
            void verify(props.demoCode);
          }}
        >
          Use code
        </button>
      </div>

      <form className="space-y-6" onSubmit={onSubmit} noValidate>
        <InputOtp
          length={4}
          value={code}
          onValueChange={(v) => {
            setCode(v);
            if (error) setError(null);
          }}
          onComplete={(v) => v && void verify(v)}
          autoFocus
          size="lg"
          variant="bordered"
          aria-label="4-digit code"
          isDisabled={isVerifying}
          isInvalid={Boolean(error)}
          errorMessage={error}
          classNames={{
            segmentWrapper: "gap-x-3 sm:gap-x-4",
            segment: "h-14 w-14 text-xl sm:h-16 sm:w-16",
          }}
        />
        <Button
          type="submit"
          size="lg"
          radius="sm"
          className="w-full bg-brand-black font-semibold text-brand-white-100"
          isLoading={isVerifying}
        >
          {props.submitLabel}
        </Button>
      </form>

      <p className="text-center text-sm text-brand-grey">
        Didn't get it?{" "}
        {wait > 0 ? (
          <span className="tabular-nums">Send a new code in {wait}s</span>
        ) : (
          <button
            type="button"
            className="rounded font-semibold text-brand-black hover:underline disabled:opacity-50"
            onClick={() => void resend()}
            disabled={isResending}
          >
            {isResending ? "Sending…" : "Send a new code"}
          </button>
        )}
      </p>
    </div>
  );
}
