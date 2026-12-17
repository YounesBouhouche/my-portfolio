import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function useQueryFetch<T>(
  url: string,
  key: string,
  map: (data: unknown) => T = (data) => data as T,
  options: RequestInit = {
    method: 'GET',
    headers: {
      accept: 'application/json',
    }
  },
  defaultValue?: T | null
): [T | null, string | null, boolean] {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fetching = async () => {
    const response = await fetch(url, options);
    if (!response.ok)
      throw new Error('Failed to fetch');
    const data = await response.json();
    if (data.Response === 'False')
      throw new Error('Failed to fetch');
    return map(data);
  };

  const { data, isFetching } = useQuery({
    queryFn: fetching,
    queryKey: [key],
    initialData: defaultValue || null,
    throwOnError(error) {
      setErrorMessage(error.message);
      return true;
    },
  });

  return [data || defaultValue || null, errorMessage, isFetching];
}