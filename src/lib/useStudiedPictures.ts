'use client';

import { useCallback, useEffect, useState } from 'react';

const KEY = 'paathsala_pictures_studied';

function load(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

// Which pictures a student has marked as studied, kept in this browser only.
export function useStudiedPictures() {
  const [studied, setStudied] = useState<string[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => setStudied(load()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const toggle = useCallback((id: string) => {
    setStudied((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        // storage is unavailable, so progress lasts only for this visit
      }
      return next;
    });
  }, []);

  return { studied, toggle };
}
