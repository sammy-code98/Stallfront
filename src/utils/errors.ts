import type { FieldValues, Path, UseFormSetError } from "react-hook-form";
import { ApiError } from "@/api/client";

export function errorMessage(err: unknown) {
  return err instanceof ApiError
    ? err.message
    : "Something went wrong. Please try again.";
}

/**
 * Puts the server's field errors on the matching form fields. Returns the
 * message to show above the form when no field could take it.
 */
export function applyApiError<T extends FieldValues>(
  err: unknown,
  setError: UseFormSetError<T>,
  fields: readonly Path<T>[],
): string | null {
  if (err instanceof ApiError && err.fieldErrors) {
    let placed = false;
    for (const [name, message] of Object.entries(err.fieldErrors)) {
      if ((fields as readonly string[]).includes(name)) {
        setError(name as Path<T>, { message }, { shouldFocus: !placed });
        placed = true;
      }
    }
    if (placed) return null;
  }
  return errorMessage(err);
}
