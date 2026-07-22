import { ClerkProvider } from "@clerk/nextjs";
import { Nunito } from "next/font/google";

import { ThemeProvider } from "@/components/ThemeProvider.tsx";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
const font = Nunito({ subsets: ["latin"] });

export const metadata = {
  title: {
    default: "HireMind AI",
    template: "%s | HireMind AI",
  },
  description:
    "Practice with AI-powered mock interviews and get instant personalized feedback. Ace your next job interview.",
  keywords: [
    "HireMind AI",
    "mock interview",
    "AI interview",
    "interview practice",
    "job interview prep",
  ],
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={font.className}>
          <Toaster />
          <ThemeProvider
            attribute="class"
            defaultTheme="white"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
