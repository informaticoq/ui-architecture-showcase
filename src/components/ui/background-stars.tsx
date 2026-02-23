"use client";

import React, { useRef, useEffect, useState } from "react";
import { useTheme } from "next-themes";

// --- TYPES ---
interface Star {
  x: number;
  y: number;
  z: number;
  prevZ: number;
}

// Type for the grid dots
interface Dot {
  x: number;
  y: number;
  opacity: number;
  targetOpacity: number;
  active: boolean;
}

export const BackgroundStars = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const isDark = theme === "dark" || theme === "system";
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    
    // ==========================================
    // CONFIGURATION
    // ==========================================
    
    // --- Night Config (Stars) ---
    let stars: Star[] = [];
    const numStars = 800; 
    const starSpeed = 0.5; 
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // --- Day Config (Dot Grid) ---
    let dots: Dot[] = [];
    const spacing = 35; // Space between dots (higher = cleaner)
    const dotSize = 1.5; // Base dot size
    const pulseSpeed = 0.02; // How fast they pulse on/off
    // Pulse color: Amber-500 (RGB format for opacity manipulation)
    const pulseColor = "245, 158, 11"; 

    // ==========================================
    // INITIALIZATION
    // ==========================================

    // Initialize Stars (Night Mode)
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * window.innerWidth - centerX,
        y: Math.random() * window.innerHeight - centerY,
        z: Math.random() * window.innerWidth,
        prevZ: Math.random() * window.innerWidth,
      });
    }

    // Initialize Grid Dots (Day Mode)
    const initDots = () => {
      dots = [];
      const cols = Math.ceil(window.innerWidth / spacing);
      const rows = Math.ceil(window.innerHeight / spacing);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots.push({
            x: i * spacing,
            y: j * spacing,
            opacity: 0.1, // Base opacity (almost invisible)
            targetOpacity: 0.1,
            active: false,
          });
        }
      }
    };
    initDots();

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (!isDark) initDots(); // Recalculate dots if resized in day mode
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // ==========================================
    // DRAW LOOP
    // ==========================================
    const draw = () => {
      // ----------------------------------------
      // DAY MODE: DOT GRID PULSE (TECH & CLEAN)
      // ----------------------------------------
      if (!isDark) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Base color for inactive dots (Soft Slate)
        const baseColor = "rgba(148, 163, 184, 0.2)"; 

        for (let dot of dots) {
          // Random "Pulse" logic
          // 1. If not active, small chance to activate
          if (!dot.active && Math.random() < 0.0005) { 
            dot.active = true;
            dot.targetOpacity = 0.8; // Bright pulse
          }

          // 2. Smooth opacity transition
          if (dot.active) {
            // Increase opacity
            if (dot.opacity < dot.targetOpacity) {
              dot.opacity += pulseSpeed;
            } else {
              // Reached peak, start fading
              dot.targetOpacity = 0.1;
              dot.active = false; // Mark as "fading down"
            }
          } else {
            // Decrease opacity back to base
            if (dot.opacity > 0.1) {
              dot.opacity -= pulseSpeed;
            }
          }

          // Draw the dot
          ctx.beginPath();
          ctx.arc(dot.x, dot.y, dotSize, 0, Math.PI * 2);
          
          // Use Amber for active dots, Slate for inactive
          if (dot.opacity > 0.2) {
             ctx.fillStyle = `rgba(${pulseColor}, ${dot.opacity})`;
          } else {
             ctx.fillStyle = baseColor;
          }
          
          ctx.fill();
        }
        
        animationFrameId = requestAnimationFrame(draw);
        return; 
      }

      // ----------------------------------------
      // NIGHT MODE: SPACE TRAVEL
      // ----------------------------------------
      
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)"; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#ffffff"; 
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      for (let star of stars) {
        star.z -= starSpeed;

        if (star.z <= 0) {
          star.z = canvas.width;
          star.prevZ = star.z;
          star.x = Math.random() * canvas.width - cx;
          star.y = Math.random() * canvas.height - cy;
        }

        const x = (star.x / star.z) * canvas.width + cx;
        const y = (star.y / star.z) * canvas.height + cy;

        const size = Math.max(0.1, (1 - star.z / canvas.width) * 1.5); 

        if (x >= 0 && x < canvas.width && y >= 0 && y < canvas.height) {
          const opacity = (1 - star.z / canvas.width);
          ctx.globalAlpha = opacity;
          
          ctx.beginPath();
          ctx.arc(x, y, size, 0, 2 * Math.PI);
          ctx.fill();
          
          ctx.globalAlpha = 1.0;
        }

        star.prevZ = star.z;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme, mounted]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10"
    />
  );
};