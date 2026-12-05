import { atomWithStorage } from "jotai/utils";

export const loginEmailAtom = atomWithStorage<string>("login-email", "");

export const createAccountEmailAtom = atomWithStorage<string>(
  "createAccount-email",
  "",
);

export const forgotPasswordEmailAtom = atomWithStorage<string>(
  "forgotPassword-email",
  "",
);
