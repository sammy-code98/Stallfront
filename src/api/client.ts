import axios, { AxiosError } from "axios";
import type { z } from "zod";
import { ApiErrorBody } from "./contracts";

export const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL || "/api";

const TOKEN_KEY = "sf:token";

/** The session token lives in localStorage so a refresh keeps you signed in. */
export const tokenStore = {
  get: (): string | null =>
    typeof localStorage === "undefined"
      ? memoryToken
      : localStorage.getItem(TOKEN_KEY),
  set: (token: string) => {
    memoryToken = token;
    if (typeof localStorage !== "undefined")
      localStorage.setItem(TOKEN_KEY, token);
  },
  clear: () => {
    memoryToken = null;
    if (typeof localStorage !== "undefined") localStorage.removeItem(TOKEN_KEY);
  },
};
let memoryToken: string | null = null;

/** Every failed request rejects with this, whatever went wrong. */
export class ApiError extends Error {
  readonly status: number;
  readonly code?: string;
  readonly fieldErrors?: Record<string, string>;

  constructor(
    status: number,
    message: string,
    code?: string,
    fieldErrors?: Record<string, string>,
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export const http = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

let onUnauthorized: (() => void) | null = null;

/** Lets the app react (e.g. redirect to login) when a session expires. */
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

http.interceptors.response.use(undefined, (error: AxiosError) => {
  if (!error.response) {
    return Promise.reject(
      new ApiError(0, "Can't reach the server. Check your connection."),
    );
  }
  const { status, data } = error.response;
  if (status === 401 && tokenStore.get()) {
    tokenStore.clear();
    onUnauthorized?.();
  }
  const body = ApiErrorBody.safeParse(data);
  return Promise.reject(
    body.success
      ? new ApiError(
          status,
          body.data.message,
          body.data.code,
          body.data.fieldErrors,
        )
      : new ApiError(status, "Something went wrong. Please try again."),
  );
});

/** Parses a response against its contract. A mismatch is a bug, so it
 *  throws loudly rather than letting bad data reach the UI. */
export function parse<T extends z.ZodTypeAny>(
  schema: T,
  data: unknown,
): z.infer<T> {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error("API contract violation", result.error.format());
    throw new ApiError(
      500,
      "Received unexpected data from the server.",
      "contract",
    );
  }
  return result.data;
}
