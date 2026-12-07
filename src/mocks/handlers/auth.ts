import { HttpResponse, http } from "msw";
import { z } from "zod";
import {
  AccountType,
  PasswordChangeInput,
  ProfileInput,
} from "@/api/contracts";
import { db, type UserRecord } from "../db";
import { DEMO_EMAIL } from "../seed";
import {
  api,
  consumeCode,
  error,
  issueCode,
  newId,
  publicUser,
  readJson,
  requireUser,
  route,
  startSession,
  validationError,
} from "../http";

const SignupBody = z.object({
  firstName: z.string().trim().min(2, "First name is required"),
  lastName: z.string().trim().min(2, "Last name is required"),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  phone: z.string().min(8, "Enter a valid phone number"),
  password: z.string().min(8, "Use at least 8 characters"),
});

const findByEmail = (email: string) =>
  db.state.users.find((u) => u.email === email.trim().toLowerCase());

/** Every new seller gets an empty draft store and onboarding record. */
function createVendor(user: UserRecord) {
  const now = new Date().toISOString();
  db.state.users.push(user);
  db.state.stores.push({
    id: newId("str"),
    vendorId: user.id,
    name: "",
    description: "",
    category: "",
    logoUrl: null,
    status: "draft",
    submittedAt: null,
    approvedAt: null,
    rating: 0,
    reviewCount: 0,
    createdAt: now,
  });
  db.state.onboarding[user.id] = {
    sections: {},
    completed: [],
    submittedAt: null,
  };
  db.commit();
}

export const authHandlers = [
  http.post(
    api("/auth/signup"),
    route(async ({ request }) => {
      const parsed = SignupBody.safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      const body = parsed.data;

      const existing = findByEmail(body.email);
      if (existing?.emailVerified) {
        return error(409, "An account with this email already exists.", {
          code: "email_taken",
          fieldErrors: { email: "This email is already registered" },
        });
      }
      const user: UserRecord = existing ?? {
        id: newId("usr"),
        email: body.email,
        password: body.password,
        firstName: body.firstName,
        lastName: body.lastName,
        phone: body.phone,
        emailVerified: false,
        accountType: null,
        isDemo: false,
        createdAt: new Date().toISOString(),
      };
      if (existing) {
        // Retrying signup before verifying just updates the details.
        Object.assign(existing, { ...body, emailVerified: false });
        db.commit();
      } else {
        createVendor(user);
      }

      const demoCode = issueCode(`signup:${user.email}`, user.id);
      return HttpResponse.json(
        { email: user.email, demoCode },
        { status: 201 },
      );
    }),
  ),

  http.post(
    api("/auth/signup/resend"),
    route(async ({ request }) => {
      const { email } = await readJson<{ email: string }>(request);
      const user = findByEmail(email ?? "");
      if (!user || user.emailVerified) {
        return error(400, "There's no pending signup for this email.");
      }
      return HttpResponse.json({
        email: user.email,
        demoCode: issueCode(`signup:${user.email}`, user.id),
      });
    }),
  ),

  http.post(
    api("/auth/signup/verify"),
    route(async ({ request }) => {
      const { email, code } = await readJson<{ email: string; code: string }>(
        request,
      );
      const key = `signup:${String(email).trim().toLowerCase()}`;
      const userId = consumeCode(key, String(code));
      const user = db.state.users.find((u) => u.id === userId)!;
      user.emailVerified = true;
      db.commit();
      return HttpResponse.json({
        token: startSession(user.id),
        user: publicUser(user),
      });
    }),
  ),

  http.post(
    api("/auth/login"),
    route(async ({ request }) => {
      const { email, password } = await readJson<{
        email: string;
        password: string;
      }>(request);
      const user = findByEmail(String(email ?? ""));
      if (!user || user.password !== password) {
        return error(401, "Email or password is incorrect.", {
          code: "invalid_credentials",
        });
      }
      if (!user.emailVerified) {
        return error(403, "Confirm your email before logging in.", {
          code: "email_unverified",
        });
      }
      const challengeId = newId("chl");
      const demoCode = issueCode(`login:${challengeId}`, user.id);
      return HttpResponse.json({ challengeId, email: user.email, demoCode });
    }),
  ),

  http.post(
    api("/auth/login/resend"),
    route(async ({ request }) => {
      const { challengeId } = await readJson<{ challengeId: string }>(request);
      const entry = db.state.codes.find(
        (c) => c.key === `login:${challengeId}`,
      );
      if (!entry) return error(400, "This login has expired. Start again.");
      const user = db.state.users.find((u) => u.id === entry.userId)!;
      return HttpResponse.json({
        challengeId,
        email: user.email,
        demoCode: issueCode(`login:${challengeId}`, user.id),
      });
    }),
  ),

  http.post(
    api("/auth/login/verify"),
    route(async ({ request }) => {
      const { challengeId, code } = await readJson<{
        challengeId: string;
        code: string;
      }>(request);
      const userId = consumeCode(`login:${challengeId}`, String(code));
      const user = db.state.users.find((u) => u.id === userId)!;
      return HttpResponse.json({
        token: startSession(user.id),
        user: publicUser(user),
      });
    }),
  ),

  http.post(
    api("/auth/demo"),
    route(() => {
      const user = findByEmail(DEMO_EMAIL);
      if (!user)
        return error(500, "The demo account is missing. Reset the demo.");
      return HttpResponse.json({
        token: startSession(user.id),
        user: publicUser(user),
      });
    }),
  ),

  http.post(
    api("/auth/logout"),
    route(({ request }) => {
      const token = request.headers
        .get("Authorization")
        ?.replace(/^Bearer /, "");
      if (token) {
        delete db.state.sessions[token];
        db.commit();
      }
      return HttpResponse.json({ ok: true });
    }),
  ),

  http.post(
    api("/auth/password/forgot"),
    route(async ({ request }) => {
      const { email } = await readJson<{ email: string }>(request);
      const user = findByEmail(String(email ?? ""));
      if (!user) {
        return error(404, "We couldn't find an account with that email.", {
          fieldErrors: { email: "No account uses this email" },
        });
      }
      return HttpResponse.json({
        email: user.email,
        demoCode: issueCode(`reset:${user.email}`, user.id),
      });
    }),
  ),

  http.post(
    api("/auth/password/verify"),
    route(async ({ request }) => {
      const { email, code } = await readJson<{ email: string; code: string }>(
        request,
      );
      const key = `reset:${String(email).trim().toLowerCase()}`;
      const userId = consumeCode(key, String(code));
      const resetToken = crypto.randomUUID();
      db.state.resetTokens[resetToken] = userId;
      db.commit();
      return HttpResponse.json({ resetToken });
    }),
  ),

  http.post(
    api("/auth/password/reset"),
    route(async ({ request }) => {
      const { resetToken, password } = await readJson<{
        resetToken: string;
        password: string;
      }>(request);
      const userId = db.state.resetTokens[resetToken];
      if (!userId)
        return error(400, "This reset link has expired. Start again.");
      if (typeof password !== "string" || password.length < 8) {
        return error(422, "Use at least 8 characters.", {
          fieldErrors: { password: "Use at least 8 characters" },
        });
      }
      const user = db.state.users.find((u) => u.id === userId)!;
      user.password = password;
      delete db.state.resetTokens[resetToken];
      // Signing out everywhere is the safe default after a reset.
      for (const [token, id] of Object.entries(db.state.sessions)) {
        if (id === userId) delete db.state.sessions[token];
      }
      db.commit();
      return HttpResponse.json({ ok: true });
    }),
  ),

  http.get(
    api("/me"),
    route(({ request }) => HttpResponse.json(publicUser(requireUser(request)))),
  ),

  http.patch(
    api("/me"),
    route(async ({ request }) => {
      const user = requireUser(request);
      const body = await readJson(request);
      // Either the account type (chosen once, before onboarding) or the
      // seller's own details from settings.
      const isProfile = ["firstName", "lastName", "phone"].some(
        (key) => key in body,
      );
      if (!isProfile) {
        const parsed = z.object({ accountType: AccountType }).safeParse(body);
        if (!parsed.success) return validationError(parsed.error);
        if (user.accountType && user.accountType !== parsed.data.accountType) {
          const store = db.state.stores.find((s) => s.vendorId === user.id);
          if (store && store.status !== "draft") {
            return error(409, "Your account type can't change after setup.");
          }
        }
        user.accountType = parsed.data.accountType;
      } else {
        const parsed = ProfileInput.safeParse(body);
        if (!parsed.success) return validationError(parsed.error);
        Object.assign(user, parsed.data);
      }
      db.commit();
      return HttpResponse.json(publicUser(user));
    }),
  ),

  http.post(
    api("/me/password"),
    route(async ({ request }) => {
      const user = requireUser(request);
      const parsed = PasswordChangeInput.safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      if (parsed.data.currentPassword !== user.password) {
        return error(400, "Your current password isn't right.", {
          fieldErrors: { currentPassword: "Incorrect password" },
        });
      }
      if (parsed.data.newPassword === user.password) {
        return error(422, "Choose a password you haven't used here before.", {
          fieldErrors: { newPassword: "Use a new password" },
        });
      }
      user.password = parsed.data.newPassword;
      db.commit();
      return HttpResponse.json({ ok: true });
    }),
  ),

  http.post(
    api("/waitlist"),
    route(async ({ request }) => {
      const parsed = z
        .object({
          email: z.string().trim().toLowerCase().email("Enter a valid email"),
        })
        .safeParse(await readJson(request));
      if (!parsed.success) return validationError(parsed.error);
      if (!db.state.waitlist.includes(parsed.data.email)) {
        db.state.waitlist.push(parsed.data.email);
        db.commit();
      }
      return HttpResponse.json({ ok: true });
    }),
  ),
];
