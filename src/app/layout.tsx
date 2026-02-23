import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google"; 
import "./globals.css";

// Importaremos estos componentes en los siguientes pasos
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { FooterWrapper } from "@/components/footer-wrapper"; 
import { BackgroundStars } from "@/components/ui/background-stars"; 
import { AuthProvider } from "@/components/auth-provider";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Enterprise UI Architecture | Showcase",
    template: "%s | UI Architecture", 
  },
  description: "Next.js 16 reference architecture showcasing advanced UI components, authentication flows, and performance optimization.",
  keywords: ["Next.js", "Tailwind CSS", "UI Architecture", "Design Engineering", "React"],
  authors: [{ name: "Frontend Engineer" }],
  creator: "Architecture Showcase",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Enterprise UI Architecture",
    description: "Build faster with engineering-grade components and robust state management.",
  },
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`
          ${inter.variable} 
          ${jetbrainsMono.variable} 
          antialiased 
          min-h-screen 
          flex 
          flex-col 
          bg-background 
          text-foreground
          selection:bg-amber-500/30 selection:text-amber-900 dark:selection:bg-amber-500/20 dark:selection:text-amber-100
        `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"      // <--- Forzando Dark Mode (Decisión de UI)
          enableSystem={false}     // <--- Ignorando SO del usuario
          disableTransitionOnChange
        >
          {/* AuthProvider demuestra conocimiento de manejo de estado global / sesión */}
          <AuthProvider>
            <BackgroundStars />
            
            {/* Efecto de ruido granulado */}
            <div
              className="pointer-events-none fixed inset-0 opacity-[0.03] z-[1] mix-blend-overlay"
              style={{ 
                backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")',
                backgroundRepeat: 'repeat',
              }}
            />

            <Navbar />
            
            <main className="flex-1 relative flex flex-col z-10">
              {children}
            </main>

            <FooterWrapper />

          </AuthProvider>
        </ThemeProvider>

        {/* Demostración de integración de Third-Party Scripts en Next.js 16 */}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS || "G-XXXXXXXXXX"} />
      </body>
    </html>
  );
}