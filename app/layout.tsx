import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const title = "Gaurav Katkar — AI Solutions Developer";
const description =
  "AI Solutions Developer building voice AI agents, RAG chatbots, workflow automation and MCP tooling with Claude. Based in Pune, India.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gauravkatkar1000.vercel.app"),
  title,
  description,
  keywords: ["AI Developer", "GenAI", "LLM", "RAG", "Voice AI", "MCP", "Anthropic Claude", "Pune"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "Gaurav Katkar", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
