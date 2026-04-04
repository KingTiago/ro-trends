/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // !! AVISO !!
    // Permite que o build termine com sucesso mesmo que
    // o projeto tenha erros de TypeScript.
    ignoreBuildErrors: true,
  },
  eslint: {
    // Também ignora erros de ESLint (regras de estilo)
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;