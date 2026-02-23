import Link from "next/link";
import { ArrowRight, Code2, Cpu, Sparkles } from "lucide-react";

// Importamos tus componentes estrella
import { LiveComponent } from "@/components/ui/live-component";
import { DynamicRenderer } from "@/components/vault/dynamic-renderer";

// --- CÓDIGO DE DEMOSTRACIÓN ---
const sandpackDemoCode = `import React from "react";
import { Zap } from "lucide-react";

export default function PremiumFeature() {
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif", background: "#0a0a0a", minHeight: "100vh", color: "white" }}>
      <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>Enterprise Authentication</h2>
      <p style={{ color: "#a3a3a3", marginBottom: "24px", lineHeight: "1.5" }}>
        Implement secure, scalable authentication flows with our pre-built robust components.
      </p>
      <button style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f59e0b", color: "black", border: "none", padding: "12px 24px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
        <Zap size={18} />
        Initialize Auth
      </button>
    </div>
  );
}`;

const reactLiveDemoCode = `export default function AnimatedCard() {
  return (
    <motion.div 
      whileHover={{ scale: 1.05, rotate: 1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300 }}
      style={{ 
        padding: '2rem', 
        background: 'linear-gradient(135deg, #f59e0b, #ea580c)', 
        borderRadius: '1rem', 
        color: 'white', 
        fontWeight: 'bold', 
        cursor: 'pointer',
        boxShadow: '0 20px 25px -5px rgba(234, 88, 12, 0.3)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
         <Zap size={24} />
         <span>Framer Motion Dynamic Render</span>
      </div>
    </motion.div>
  )
}`;

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center w-full pb-24 pt-20 md:pt-32">
      
      {/* HERO SECTION */}
      <section className="container max-w-5xl px-6 flex flex-col items-center text-center gap-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          Next.js 16 Architecture Showcase
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white max-w-4xl">
          Engineering the <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
            Future of Web Interfaces
          </span>
        </h1>

        <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          A production-ready reference architecture demonstrating scalable UI components, 
          advanced state management, and optimized rendering strategies.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <Link 
            href="#components" 
            className="flex items-center gap-2 h-12 px-8 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-semibold hover:scale-105 transition-transform shadow-xl shadow-black/10 dark:shadow-white/10"
          >
            <Code2 className="w-4 h-4" />
            Explore Architecture
          </Link>
          <a 
            href="https://github.com/" 
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 h-12 px-8 rounded-full bg-transparent border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
          >
            View Source Code
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* COMPONENT SHOWCASE GRID */}
      <section id="components" className="container max-w-7xl px-6 mt-32 md:mt-48 w-full relative z-10">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
            <Cpu className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
          </div>
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white tracking-tight">
            Core Components in Action
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full items-start">
          
          {/* SANDPACK COMPONENT */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 mb-2">
               <h3 className="font-bold text-lg text-neutral-900 dark:text-white">Sandpack Engine (Locked)</h3>
               <p className="text-sm text-neutral-500">Demonstrates secure browser-side compilation with locked states based on user session context.</p>
            </div>
            {/* Como isPremium es true y el usuario del mock no está logueado, ¡mostrará tu candado! */}
            <LiveComponent code={sandpackDemoCode} isPremium={true} />
          </div>

          {/* REACT LIVE COMPONENT */}
          <div className="flex flex-col gap-4">
             <div className="flex flex-col gap-1 mb-2">
               <h3 className="font-bold text-lg text-neutral-900 dark:text-white">Dynamic AST Renderer</h3>
               <p className="text-sm text-neutral-500">Parses raw strings via Regex, strips imports, and dynamically renders Framer Motion nodes.</p>
             </div>
             <div className="h-[400px]">
               <DynamicRenderer code={reactLiveDemoCode} />
             </div>
          </div>

        </div>
      </section>

    </div>
  );
}