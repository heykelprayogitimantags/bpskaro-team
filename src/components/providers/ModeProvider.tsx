"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { ExperienceMode } from "@/types";

interface ModeContextValue {
  mode: ExperienceMode;
  isOfficial: boolean;
  isAfterHours: boolean;
  setMode: (nextMode: ExperienceMode) => void;
  toggleMode: () => void;
}

const ModeContext = createContext<ModeContextValue | undefined>(undefined);

const STORAGE_KEY = "maganghub-bps-karo-mode";
const MODE_EVENT = "maganghub-mode-change";

function subscribeToMode(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(MODE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(MODE_EVENT, callback);
  };
}

function getClientMode(): ExperienceMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "official" || saved === "after-hours") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return "official";
}

function getServerMode(): ExperienceMode {
  return "official";
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const mode = useSyncExternalStore(subscribeToMode, getClientMode, getServerMode);

  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  const setMode = (nextMode: ExperienceMode) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // ignore storage errors
    }
    document.documentElement.setAttribute("data-mode", nextMode);
    window.dispatchEvent(new Event(MODE_EVENT));
  };

  const toggleMode = () => {
    setMode(mode === "official" ? "after-hours" : "official");
  };

  return (
    <ModeContext.Provider
      value={{
        mode,
        isOfficial: mode === "official",
        isAfterHours: mode === "after-hours",
        setMode,
        toggleMode,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
