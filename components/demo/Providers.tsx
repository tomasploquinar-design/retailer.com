"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { DemoModal } from "./DemoModal";

interface DemoContextValue {
  /** Opens the review form, optionally with the store name already filled in. */
  openDemo: (store?: string) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used inside <Providers>");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({ key: 0, store: "" });

  const openDemo = useCallback((store = "") => {
    setForm((f) => ({ key: f.key + 1, store }));
    dialogRef.current?.showModal();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <DemoContext.Provider value={{ openDemo }}>
        {children}
        <DemoModal ref={dialogRef} formKey={form.key} store={form.store} />
      </DemoContext.Provider>
    </MotionConfig>
  );
}
