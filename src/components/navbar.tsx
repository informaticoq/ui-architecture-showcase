"use client";

import Link from "next/link";
import Image from "next/image"; 
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ModeToggle } from "@/components/mode-toggle";
import { 
  Search, 
  Menu, 
  LogOut, 
  LayoutDashboard, 
  User 
} from "lucide-react";

// --- AUTH ---
import { useAuth } from "@/components/auth-provider";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export function Navbar() {
  const { user } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/store?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/50 dark:border-white/[0.08] bg-white/80 dark:bg-black/80 backdrop-blur-2xl transition-all">
      <div className="container flex h-20 max-w-7xl items-center justify-between px-6 mx-auto">
        
        {/* --- LEFT: LOGO + NAV + SEARCH + TOGGLE --- */}
        <div className="flex items-center gap-6 lg:gap-8 flex-1">
          
          {/* Dynamic Logo (Light/Dark Mode) */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="relative h-10 w-32"> 
              
              {/* 1. BLACK LOGO: Visible in Light Mode */}
              <Image 
                src="/images/logo-oficial-negro.png" 
                alt="Architecture Showcase Light Mode"
                fill
                className="object-contain object-left dark:hidden" 
                priority 
              />

              {/* 2. WHITE LOGO: Visible in Dark Mode */}
              <Image 
                src="/images/logo-oficial-blanco.png" 
                alt="Architecture Showcase Dark Mode"
                fill
                className="object-contain object-left hidden dark:block" 
                priority 
              />
              
            </div>
          </Link>

          {/* Separator */}
          <div className="hidden md:block h-6 w-px bg-neutral-200 dark:bg-neutral-800 shrink-0"></div>

          {/* Links */}
          <nav className="hidden md:flex items-center gap-6 shrink-0">
            <Link href="/store" className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
              Store
            </Link>
            <Link href="/components" className="text-sm font-medium text-neutral-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-500 transition-colors flex items-center gap-1.5">
              Component Vault
              <span className="flex h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse"></span>
            </Link>
            <Link href="/blog" className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">
              Blog
            </Link>
          </nav>

          {/* Search + Toggle */}
          <div className="hidden lg:flex items-center gap-3 ml-2">
             {/* Compact Search */}
             <form onSubmit={handleSearch} className="relative group w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400 group-focus-within:text-amber-500 transition-colors" />
                <input 
                  type="text"
                  placeholder="Search assets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-full rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100/50 dark:bg-neutral-900/50 pl-9 pr-10 text-xs font-medium text-neutral-900 dark:text-white focus:border-amber-500/50 focus:bg-white dark:focus:bg-neutral-900 focus:outline-none focus:ring-0 transition-all placeholder:text-neutral-500"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[10px] text-neutral-400 opacity-50 font-mono">
                    ⌘K
                </div>
             </form>

             {/* Theme Toggle */}
             <ModeToggle />
          </div>
        </div>

        {/* --- RIGHT: USER ACTIONS --- */}
        <div className="flex items-center gap-3 pl-4 shrink-0">
            
            {/* Mobile Search/Toggle */}
            <div className="lg:hidden flex items-center gap-2">
               <ModeToggle />
            </div>

            {user ? (
              // === LOGGED IN STATE ===
              <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-500">
                
                {/* Dashboard Button */}
                <Link 
                  href="/dashboard"
                  className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black font-bold text-xs shadow-lg hover:opacity-90 transition-opacity"
                >
                   <LayoutDashboard className="w-3.5 h-3.5" />
                   Dashboard
                </Link>

                {/* User Email Badge */}
                <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                   <User className="w-3.5 h-3.5 text-neutral-500" />
                   <span className="text-xs font-medium text-neutral-600 dark:text-neutral-300">
                      {user.email}
                   </span>
                </div>

                {/* Sign Out Button */}
                <button
                  onClick={() => signOut(auth)}
                  className="flex items-center gap-2 text-xs font-bold bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-3 py-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors border border-transparent hover:border-red-200 dark:hover:border-red-800"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>

              </div>
            ) : (
              // === LOGGED OUT STATE ===
              <>
                <Link 
                  href="/login" 
                  className="hidden md:inline-flex text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors"
                >
                  Log in
                </Link>

                <Link
                  href="/pricing"
                  className="hidden sm:inline-flex h-9 items-center justify-center rounded-full bg-neutral-900 dark:bg-white px-5 text-sm font-medium text-white dark:text-black shadow-lg shadow-neutral-500/10 hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-all hover:scale-[1.02]"
                >
                  Get Access
                </Link>
              </>
            )}
            
            {/* Mobile Menu */}
            <button className="md:hidden p-2 -mr-2 text-neutral-600 dark:text-neutral-400">
              <Menu className="h-6 w-6" />
            </button>
        </div>
      </div>
    </header>
  )
}