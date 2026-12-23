import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El CV cambió de nombre: el link anterior lleva al nuevo.
  async redirects() {
    return [{ source: "/cv/agustina-surraco-cv.pdf", destination: "/cv/Agustina-Surraco-CV-Product-Designer.pdf", permanent: true }];
  },
};

export default nextConfig;
