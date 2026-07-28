import React, { createContext, useContext } from 'react';
import { useEasterEggs } from './hooks/useEasterEggs';

export const EasterEggContext = createContext<ReturnType<typeof useEasterEggs> | null>(null);

export const useEasterEggContext = () => {
  const ctx = useContext(EasterEggContext);
  if (!ctx) throw new Error("Missing EasterEggContext");
  return ctx;
};
