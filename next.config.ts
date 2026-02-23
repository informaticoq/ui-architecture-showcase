import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Opciones de configuración */
  reactStrictMode: true,
  images: {
    // Si más adelante usas imágenes de dominios externos, se agregan aquí
    remotePatterns: [],
  },
};

export default nextConfig;