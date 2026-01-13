"use client";

import { ThemeProvider, CssBaseline } from "@mui/material";
import { useTheme as useNextTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";
import { lightTheme, darkTheme } from "./theme";

export default function MuiThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // ✅ Hook is always called
  const theme = useMemo(
    () => (resolvedTheme === "dark" ? darkTheme : lightTheme),
    [resolvedTheme]
  );

  if (!mounted) return null;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
