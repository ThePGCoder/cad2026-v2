// app/layout.tsx
import { ThemeProvider as NextThemeProvider } from "next-themes";
import MuiThemeProvider from "@/theme/MuiThemeProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <NextThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <MuiThemeProvider>{children}</MuiThemeProvider>
        </NextThemeProvider>
      </body>
    </html>
  );
}
