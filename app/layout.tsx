import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stayfinder | Find your place in the world",
  description: "Discover unique stays for your next trip.",
};

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode }>) => {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
};

export default RootLayout;
