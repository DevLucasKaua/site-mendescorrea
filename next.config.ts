import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportação estática para hospedagem em cPanel/Apache (sem Node.js)
  output: "export",
  // Sem servidor de otimização de imagens na hospedagem estática
  images: { unoptimized: true },
};

export default nextConfig;
