# PZZ — Intro WebGL (Next.js + Three.js)

Projeto pronto (App Router) com abertura premium em WebGL:
- fundo preto com grain procedural e glow editorial
- tecido (plane subdividido) com ondulação lenta + shading “studio”
- partículas minimalistas (poeira) em profundidade
- logotipo **3D extrudado** no WebGL com “light sweep” (reveal)
- parallax por mouse/touch
- scroll transition: tecido sobe, logo 3D recolhe, UI central some; topo permanece

## Requisitos
- Node.js **20.9+** (Next.js 16 exige Node 20.9+)

## Rodar localmente
```bash
npm install
npm run dev
```

## Deploy (Vercel / Render / etc.)
Suba o repositório (ou zip) e rode build/start padrão:
- Build: `npm run build`
- Start: `npm run start`

## Deploy no Netlify (recomendado)

Este projeto é um **Next.js (App Router)**. No Netlify, a forma recomendada é **Git-backed deploy** (importar um repositório) para que o Netlify execute o `next build` e aplique o runtime (OpenNext) automaticamente.

Já incluí:
- `netlify.toml` com `command = "npm run build"` e `publish = ".next"` (valores típicos para Next no Netlify).
- `.nvmrc` e `.node-version` fixando **Node 20.9.0**.

### Passo a passo
1. Suba a pasta do projeto em um repositório (GitHub/GitLab/Bitbucket).
2. Netlify → **Add new site** → **Import an existing project**.
3. Se o Netlify não preencher automaticamente, confirme:
   - Build command: `npm run build`
   - Publish directory: `.next`

## Deploy no Netlify sem Git (drag & drop)

Se você está usando o recurso de **upload/manual (drag & drop)**, ele aceita apenas **arquivos estáticos já prontos** (HTML/CSS/JS). Para Next.js, o caminho é gerar um **static export** e subir a pasta resultante (`out`).

Resumo:
1. Rode localmente:
   ```bash
   npm install
   npm run build:static
   ```
2. Isso vai gerar a pasta `out/` (HTML/CSS/JS prontos).
3. Faça o upload **da pasta `out/`** no Netlify.

Obs.: no Windows, a forma mais simples é setar a variável antes de rodar o build
(pois `PZZ_STATIC_EXPORT=1 ...` não funciona em cmd.exe):
```powershell
$env:PZZ_STATIC_EXPORT='1'; npm run build
```

## Fonte do logo 3D
O arquivo de fonte typeface (Three.js) já está incluído em:
`public/fonts/helvetiker_regular.typeface.json`

Para trocar a fonte por outra (com licença adequada), gere um `.typeface.json` e substitua o arquivo.

## Ajustes rápidos
- Texto da marca 3D: em `components/IntroWebGL.tsx` → `const BRAND_TEXT = "PZZ"`
- Linhas editoriais: `components/IntroUI.tsx`
- Shaders: `lib/clothMaterial.ts`, `lib/logoMaterial.ts`, `lib/backgroundMaterial.ts`
