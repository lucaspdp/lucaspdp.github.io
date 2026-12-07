// No GitHub Pages o site pode morar em /nome-do-repo. O workflow passa esse
// prefixo em PAGES_BASE_PATH; em usuario.github.io ele vem vazio.
const basePath = process.env.PAGES_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
