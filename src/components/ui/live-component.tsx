"use client";

import { Sandpack } from "@codesandbox/sandpack-react";
import { useAuth } from "@/components/auth-provider";
import { Lock, Zap } from "lucide-react";
import Link from "next/link";

interface LiveComponentProps {
  code: string;
  isPremium?: boolean;
}

export function LiveComponent({ code, isPremium = false }: LiveComponentProps) {
  const { user } = useAuth();
  
  // Security logic: If it's premium and there's no user, it's locked.
  const isLocked = isPremium && !user;

  return (
    <div className="border border-neutral-200 dark:border-white/10 rounded-xl overflow-hidden bg-white dark:bg-neutral-900 mb-10 shadow-sm relative">
      
      {/* 1. LIVE PREVIEW (Sandpack) */}
      <div className="relative">
         <Sandpack 
           template="react"
           theme="dark"
           files={{
             "/App.js": code, 
           }}
           options={{
             showNavigator: false, 
             showTabs: false,      
             editorHeight: 300,    
             showLineNumbers: true,
             readOnly: isLocked,   
           }}
           customSetup={{
             dependencies: {
               "lucide-react": "latest",
               "framer-motion": "latest",
               "clsx": "latest",
               "tailwind-merge": "latest"
             },
           }}
         />
      </div>

      {/* 2. SECURITY LAYER (LOCK) */}
      {isLocked && (
        <div className="absolute inset-0 top-[300px] z-10 backdrop-blur-sm flex flex-col items-center justify-center bg-black/50 text-center p-6">
            <div className="bg-neutral-900/90 border border-white/10 p-6 rounded-2xl shadow-2xl backdrop-blur-md text-center">
                <Lock className="w-6 h-6 text-amber-500 mx-auto mb-3" />
                <h3 className="text-white font-bold mb-1">Code Locked</h3>
                <p className="text-neutral-400 text-xs mb-4">
                   This component is premium. <br/> Log in or upgrade to copy.
                </p>
                <Link href="/login" className="flex items-center justify-center gap-2 w-full py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold rounded-lg transition-colors">
                    <Zap className="w-4 h-4" /> Log In / Buy
                </Link>
            </div>
        </div>
      )}
    </div>
  );
}