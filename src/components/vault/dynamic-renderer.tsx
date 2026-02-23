"use client";

import React from "react";
import { LiveProvider, LiveError, LivePreview } from "react-live";
import * as LucideIcons from "lucide-react";
import * as FramerMotion from "framer-motion";
import Link from "next/link";

// 1. INJECTED SCOPE (Available tools for the dynamic code)
const scope = {
  React,
  ...LucideIcons,      
  ...FramerMotion,     
  Link,
  useState: React.useState,
  useEffect: React.useEffect,
  useRef: React.useRef,
};

interface DynamicRendererProps {
  code: string;
}

export function DynamicRenderer({ code }: DynamicRendererProps) {
  
  // 2. CODE CLEANUP
  // Removes imports and exports to allow raw string rendering
  const cleanCode = React.useMemo(() => {
    if (!code) return "";
    
    return code
      .replace(/import\s+.*?from\s+['"].*?['"];?/g, "")
      .replace(/"use client";/g, "")
      .replace(/export default function\s+(\w+)/, "function $1") 
      + `\n\n render(<${getComponentName(code)} />);`; 
  }, [code]);

  return (
    <div className="w-full h-full min-h-[200px] flex items-center justify-center bg-neutral-100 dark:bg-neutral-900/50 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
      <LiveProvider code={cleanCode} scope={scope} noInline={true}>
        <div className="flex flex-col w-full h-full items-center justify-center">
            <LiveError className="text-red-500 text-xs p-4 bg-red-500/10 rounded-lg w-full mb-4 font-mono" />
            <LivePreview className="w-full flex items-center justify-center" />
        </div>
      </LiveProvider>
    </div>
  );
}

// Helper to extract function name for the render() call
function getComponentName(code: string) {
  const match = code.match(/export default function\s+(\w+)/);
  return match ? match[1] : "Component";
}