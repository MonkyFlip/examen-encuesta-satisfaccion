/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Necesario para el Dockerfile: genera una carpeta .next/standalone
  // con todo lo necesario para correr sin node_modules completos.
  output: 'standalone',
};

export default nextConfig;
