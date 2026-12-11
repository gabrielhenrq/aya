import type { NextConfig } from "next";

/** Site estático em `out/`, servido pelo Firebase Hosting. Remova `output` se o app passar a ter rotas no servidor. */
const nextConfig: NextConfig = { output: "export", devIndicators: false };

export default nextConfig;
