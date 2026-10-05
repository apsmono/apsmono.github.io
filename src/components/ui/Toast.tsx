import React, { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Info } from "lucide-react";
import { EASE } from "@/lib/motion";

interface ToastMessage {
  id: number;
  text: string;
  type?: "success" | "info";
}

interface ToastContextValue {
  showToast: (text: string, type?: "success" | "info") => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string, type: "success" | "info" = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-6 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-border bg-card/95 px-4 py-2 text-sm font-medium text-text shadow-lift backdrop-blur-md"
            >
              {toast.type === "success" ? (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-on-accent">
                  <Check size={12} strokeWidth={2.5} />
                </span>
              ) : (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-surface text-accent">
                  <Info size={12} />
                </span>
              )}
              <span>{toast.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
