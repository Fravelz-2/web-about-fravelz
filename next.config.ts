import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Rutas de WEB-Time (archivado) que ahora viven en /herramientas.
  async redirects() {
    return [
      { source: "/inicio", destination: "/", permanent: true },
      { source: "/perfil", destination: "/vida", permanent: true },
      { source: "/pelicula", destination: "/vida", permanent: true },
      { source: "/fases", destination: "/", permanent: true },
      { source: "/herramientas", destination: "/", permanent: true },
      { source: "/pomodoro", destination: "/herramientas/pomodoro", permanent: true },
      {
        source: "/temporizador",
        destination: "/herramientas/temporizador",
        permanent: true,
      },
      { source: "/hora", destination: "/herramientas/hora", permanent: true },
    ];
  },
};

export default nextConfig;
