import {useMemo, useState} from "react";
import {lazyProvider} from "../mf";

export function useRemoteComponent<Props>(
  alias: string,
  exposeName = 'App'
) {
  const [retryKey, setRetryKey] = useState(0);

  const Remote = useMemo(
    () => lazyProvider<Props>(alias, exposeName),
    [alias, exposeName, retryKey]
  );

  const retry = () => setRetryKey(prev => prev + 1);

  return {
    Remote,
    retryKey,
    retry,
  } as const;
}
