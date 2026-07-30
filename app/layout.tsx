import type {
  Metadata,
} from "next";

import "./globals.css";

import ThemeProvider from "../components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "Florida",
  description: "Florida website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}