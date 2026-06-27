import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Narmadha Devi M | Software Developer & Security Enthusiast",
  description: "Portfolio of Narmadha Devi M, a B.Tech Computer Science student specializing in Backend Engineering, Cybersecurity, and Applied AI. Discover projects, technical skills, and professional experience.",
  keywords: ["Narmadha Devi M", "Narmadha Devi", "Software Developer Portfolio", "Backend Engineer", "Cybersecurity Student", "Applied AI", "FastAPI", "React", "Python"],
  authors: [{ name: "Narmadha Devi M" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#090616] text-[#f3f1fa] antialiased">
        {children}
      </body>
    </html>
  );
}
