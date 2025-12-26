/** @type {import('next').NextConfig} */
const isStaticExport =
  process.env.PZZ_STATIC_EXPORT === "1" ||
  process.env.PZZ_STATIC_EXPORT === "true";

const nextConfig = {
  reactStrictMode: true,

  // Para deploy manual (drag & drop) no Netlify ou qualquer host estático:
  // gere HTML/CSS/JS em /out rodando: PZZ_STATIC_EXPORT=1 npm run build
  ...(isStaticExport
    ? {
        output: "export",

        // Se no futuro você usar next/image em modo export, precisa desativar
        // o otimizador padrão (requer server). Mantemos já pronto.
        images: { unoptimized: true },
      }
    : {}),
};

module.exports = nextConfig;
