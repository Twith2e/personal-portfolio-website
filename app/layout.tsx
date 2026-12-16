import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Geist,
  Geist_Mono,
} from "next/font/google";
import "./globals.css";
import TitleOnBlur from "@/components/layout/TitleOnBlur";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-bricolage-grotesque",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abdulbasit Adebajo",
  description: "My portfolio website",
};

// Runs before paint: follows the OS theme, unless a manual pick was made under the current OS theme (see lib/theme.ts).
const themeScript = `(function(){try{var d=document.documentElement,sys=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",s=(localStorage.getItem("theme")||"").split(":"),t=sys;if((s[0]==="light"||s[0]==="dark")&&s[1]===sys){t=s[0]}else{localStorage.removeItem("theme")}d.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${bricolageGrotesque.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <TitleOnBlur />
        {children}
      </body>
    </html>
  );
}
