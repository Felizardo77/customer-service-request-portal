import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";

export function useUrlParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParam = useCallback(
    (key: string) => searchParams.get(key),
    [searchParams],
  );

  const setParams = useCallback(
    (
      params: Record<string, string | number | boolean | undefined | null>,
      options?: { replace?: boolean },
    ) => {
      const newParams = new URLSearchParams(searchParams.toString());

      Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") {
          newParams.delete(key);
        } else {
          newParams.set(key, String(value));
        }
      });

      setSearchParams(newParams, { replace: options?.replace ?? true });
    },
    [searchParams, setSearchParams],
  );

  const deleteParams = useCallback(
    (...keys: string[]) => {
      const newParams = new URLSearchParams(searchParams.toString());
      keys.forEach((key) => newParams.delete(key));
      setSearchParams(newParams, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  const getAllParams = useCallback(() => {
    return Object.fromEntries(searchParams.entries());
  }, [searchParams]);

  return {
    getParam,
    setParams,
    deleteParams,
    getAllParams,
    searchParams,
  };
}