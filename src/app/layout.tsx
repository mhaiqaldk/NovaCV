import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { VaultProvider } from "@/context/VaultContext";

export const metadata: Metadata = {
  title: "NovaCV | Premium Resume Builder",
  description: "Build beautiful, ATS-friendly resumes and track your applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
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
          <div style={{ display: 'flex', minHeight: '100vh' }}>
            <Sidebar />
            <main style={{ marginLeft: '260px', flex: 1, padding: '32px' }}>
              {children}
            </main>
          </div>
        </VaultProvider>
      </body>
    </html>
  );
}
