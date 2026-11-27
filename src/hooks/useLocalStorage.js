import { useState, useEffect } from 'react';

export function readFromLocalStorage(key, fallbackValue, validator) {
  if (typeof window === 'undefined') {
    return fallbackValue;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallbackValue;
    }
    const parsed = JSON.parse(raw);
    return typeof validator === 'function' ? validator(parsed) : parsed;
  } catch {
    return fallbackValue;
  }
}

export function writeToLocalStorage(key, value) {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }
}

export function useLocalStorage(key, initialValue, validator) {
  const [storedValue, setStoredValue] = useState(() =>
    readFromLocalStorage(key, initialValue, validator)
  );

  useEffect(() => {
    writeToLocalStorage(key, storedValue);
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
