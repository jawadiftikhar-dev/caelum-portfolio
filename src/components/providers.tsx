"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ToastViewport } from "@/components/ui/toast-viewport";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange={false}
      storageKey="caelum-theme"
    >
      {children}
      <ToastViewport />
    </NextThemesProvider>
  );
}
