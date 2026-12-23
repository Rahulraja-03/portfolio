import { Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata = {
  title: "Rahulraja G | Full Stack Developer",
  description:
    "Portfolio of Rahulraja G, a Full Stack Developer with 3 years of experience building scalable web and mobile applications with React, Next.js, Angular, React Native, and ASP.NET.",
  keywords: [
    "Rahulraja G",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Angular",
    "ASP.NET",
    "C#",
    "Portfolio",
  ],
  authors: [{ name: "Rahulraja G" }],
  openGraph: {
    title: "Rahulraja G | Full Stack Developer",
    description:
      "Full Stack Developer specializing in Angular, React, Next.js, React Native, .NET, and modern database systems.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${workSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white font-sans text-textPrimary antialiased selection:bg-primary-soft selection:text-textPrimary">
        {children}
      </body>
    </html>
  );
}
