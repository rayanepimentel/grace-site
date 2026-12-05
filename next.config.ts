import type { NextConfig } from "next";

const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  devIndicators: false,
  output: "export",          // gera a pasta /out com HTML estático
  trailingSlash: true,       // /equipe/ -> equipe/index.html (evita 404 no Pages)
  images: { unoptimized: true }, // o otimizador de imagens do Next precisa de servidor
  basePath,
  assetPrefix: basePath || undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;