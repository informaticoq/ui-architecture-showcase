import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        spotlight: "spotlight 2s ease .75s 1 forwards",
        scroll: "scroll 40s linear infinite",
      },
      keyframes: {
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-72%, -62%) scale(0.5)",
          },
          "100%": {
            opacity: "1",
            transform: "translate(-50%,-40%) scale(1)",
          },
        },
        scroll: { 
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  // 🔥 SAFELIST OPTIMIZADO PARA RENDERIZADO DINÁMICO 🔥
  // Asegura que las clases dinámicas de los componentes UI se compilen correctamente.
  // Optimizado para reducir el tamaño del CSS final.
  safelist: [
    {
      // 1. Colores principales para componentes dinámicos
      pattern: /^(bg|text|border|from|to|via)-(orange|indigo|violet|emerald|amber|neutral)-.+/,
      variants: ["hover", "group-hover", "dark"],
    },
    {
      // 2. Utilidades de estructura básicas renderizadas en tiempo de ejecución
      pattern: /^(opacity|w|h|rotate)-.+/,
    }
  ],
  plugins: [],
};
export default config;