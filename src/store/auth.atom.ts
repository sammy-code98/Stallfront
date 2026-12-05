/**
 * Hand-off state between the steps of a code flow (sign-up, login,
 * password reset). It lives in sessionStorage so a refresh mid-flow keeps
 * working, and it is cleared once the flow finishes.
 */
import { atomWithStorage, createJSONStorage } from "jotai/utils";

const sessionJson = <T>() => createJSONStorage<T>(() => sessionStorage);

/** An email we "sent" a code to. The mock API returns the code itself
 *  (`demoCode`) because nothing is really emailed. */
export type PendingCode = { email: string; demoCode: string };

export const signupAtom = atomWithStorage<PendingCode | null>(
  "sf:signup",
  null,
  sessionJson(),
  { getOnInit: true },
);

export const loginChallengeAtom = atomWithStorage<
  (PendingCode & { challengeId: string }) | null
>("sf:login", null, sessionJson(), { getOnInit: true });

export const passwordResetAtom = atomWithStorage<
  (PendingCode & { resetToken?: string }) | null
>("sf:reset", null, sessionJson(), { getOnInit: true });

/** Remembered so the login form can prefill it. Read on first render,
 *  because the form captures its defaults then. */
export const lastEmailAtom = atomWithStorage<string>(
  "sf:last-email",
  "",
  undefined,
  { getOnInit: true },
);
