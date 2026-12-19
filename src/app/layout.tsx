import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { VaultProvider } from "@/context/VaultContext";
import { fraunces, inter } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "NovaCV | CV and cover letter builder",
  description: "Keep your work history in one place and turn it into a clean CV and cover letters.",
  appleWebApp: { title: "NovaCV", capable: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                let theme = localStorage.getItem('theme');
                if (!theme) {
                  theme = 'system';
                  localStorage.setItem('theme', theme);
                }
                if (theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                } else if (theme === 'light') {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body>
        <VaultProvider>
          <div className="app-shell">
            <Sidebar />
            <main className="app-main">
              {children}
            </main>
          </div>
        </VaultProvider>
      </body>
    </html>
  );
}
