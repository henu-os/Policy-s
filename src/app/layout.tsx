import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "HENU OS Corporate Policies & Terms — HENU OS PRIVATE LIMITED",
  description:
    "HENU OS PRIVATE LIMITED — Official Corporate Policies, Terms & Conditions, and Service Policy Documentation",
};

const ANTI_FLASH_SCRIPT = `
(function() {
  try {
    var pref = localStorage.getItem('henu-theme') || 'light';
    var isDark = pref === 'dark' || (pref === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.dataset.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.dataset.theme = 'light';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FLASH_SCRIPT }} />
      </head>
      <body className="min-h-screen henu-bg henu-text">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
