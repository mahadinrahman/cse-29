"use client";

import { Toaster } from "sonner";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        classNames: {
          toast:
            "rounded-xl border border-slate-200/60 bg-white/90 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/90",
        },
      }}
    />
  );
}
