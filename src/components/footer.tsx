"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Twitter, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

export function Footer() {
  const pathname = usePathname();
  
  // LOGIC: Push the footer to the right if we are in the Component Vault (Sidebar layout)
  const isVault = pathname?.startsWith("/components");

  return (
    <footer 
      className={cn(
        "border-t border-neutral-200 dark:border-white/10 bg-white dark:bg-black py-16 px-6 relative overflow-hidden transition-all duration-300",
        isVault ? "lg:ml-72 border-t-neutral-200 dark:border-t-white/5" : ""
      )}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 relative z-10">
        
        {/* COLUMN 1: BRANDING */}
        <div className="flex flex-col gap-6 max-w-sm">
          <Link href="/" className="flex items-center gap-2 group w-fit">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="h-4 w-4 fill-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-neutral-900 dark:text-white">
              UIXTRA
            </span>
          </Link>
          <p className="text-neutral-500 dark:text-neutral-400 text-sm leading-relaxed">
            The atomic standard for digital architects. 
            We build the components that build the internet of 2026.
          </p>
          
          {/* SOCIAL LINKS */}
          <div className="flex gap-3">
            <SocialIcon 
                href="https://x.com/UixtraTeam" 
                icon={Twitter} 
                label="Twitter / X"
            />
            <SocialIcon 
                href="https://www.linkedin.com/in/alexis-quiroz-gajardo-40220a3b1/" 
                icon={Linkedin} 
                label="LinkedIn"
            />
            <SocialIcon 
                href="https://www.producthunt.com/@uixtra" 
                icon={ProductHuntIcon} 
                label="Product Hunt"
            />
          </div>
        </div>

        {/* COLUMN 2: ECOSYSTEM */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 md:gap-20">
          <FooterColumn 
            title="Products" 
            links={[
              { name: "Brandify Template", href: "/store/brandify" },
              { name: "Component Vault", href: "/components" },
              { name: "Prompt Engine", href: "/store" },
              { name: "All UI Kits", href: "/store" },
            ]} 
          />
          <FooterColumn 
            title="Company" 
            links={[
              { name: "About", href: "/about" },
              { name: "Engineering Blog", href: "/blog" }, 
              { name: "Community Drops", href: "/blog?category=drops" }, 
              { name: "Changelog", href: "/changelog" },
            ]} 
          />
          <FooterColumn 
            title="Legal" 
            links={[
              { name: "Privacy Policy", href: "/privacy" },
              { name: "Terms of Service", href: "/terms" },
              { name: "License", href: "/license" },
            ]} 
          />
        </div>
      </div>

      {/* COPYRIGHT & STATUS */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
        <p>© 2026 UIXTRA Labs. All rights reserved.</p>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono font-medium text-emerald-600 dark:text-emerald-500">All Systems Operational</span>
        </div>
      </div>

      {/* BACKGROUND TYPOGRAPHY EFFECT */}
      <div className="absolute -bottom-4 md:-bottom-10 left-0 right-0 text-center pointer-events-none select-none opacity-[0.03] dark:opacity-[0.05] overflow-hidden z-0">
        <h1 className="text-[18vw] font-bold tracking-tighter text-black dark:text-white leading-none whitespace-nowrap blur-sm">
          UIXTRA
        </h1>
      </div>
    </footer>
  );
}

// --- SUB-COMPONENTS ---

function SocialIcon({ icon: Icon, href, label }: { icon: any, href: string, label: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-2.5 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 border border-transparent hover:border-amber-500/30 hover:bg-amber-500 hover:text-white transition-all duration-300"
    >
      <Icon className="w-4 h-4" />
    </a>
  )
}

function FooterColumn({ title, links }: { title: string, links: { name: string, href: string }[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-semibold text-neutral-900 dark:text-white tracking-tight">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="text-sm text-neutral-500 dark:text-neutral-400 hover:text-amber-600 dark:hover:text-amber-500 transition-colors">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// Custom SVG Icon (Since Lucide doesn't have Product Hunt)
function ProductHuntIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10 6.8h4.1c2.4 0 4 1.6 4 3.6s-1.6 3.6-4 3.6H12v3.2h-2V6.8zm2 2v3.2h2c1.3 0 2.1-.8 2.1-1.6s-.8-1.6-2.1-1.6H12z"
        fill="currentColor"
      />
    </svg>
  );
}