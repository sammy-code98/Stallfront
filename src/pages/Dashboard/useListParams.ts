import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

type Change<K extends string> = Partial<
  Record<K | "page", string | number | null>
>;

/**
 * List filters kept in the URL, so a filtered view survives a reload, can be
 * shared, and works with the back button. Any filter change goes back to
 * page one.
 */
export function useListParams<K extends string>(keys: readonly K[]) {
  const [params, setParams] = useSearchParams();

  const values = useMemo(
    () =>
      Object.fromEntries(keys.map((k) => [k, params.get(k) ?? ""])) as Record<
        K,
        string
      >,
    // `keys` is a constant list at each call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [params],
  );
  const page = Math.max(1, Number(params.get("page")) || 1);

  const set = useCallback(
    (changes: Change<K>) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(changes)) {
            if (value === null || value === "" || value === undefined) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          }
          if (!("page" in changes)) next.delete("page");
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  const isFiltered = keys.some((k) => params.has(k));
  const clear = useCallback(
    () => set(Object.fromEntries(keys.map((k) => [k, null])) as Change<K>),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [set],
  );

  return { values, page, set, isFiltered, clear };
}
