import {useEffect, useState} from "react";
import {ZodType} from "zod";

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  schema: ZodType<T>
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const storedValue = localStorage.getItem(key);

      if (!storedValue) return initialValue;

      const result = schema.safeParse(
        JSON.parse(storedValue)
      );

      return result.success
        ? result.data
        : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.error('Не удалось сохранить значение', key);
    }
  }, [key, value]);

  return [value, setValue] as const;
}
