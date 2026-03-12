# AI Stack Weekly — Blog + Newsletter Site

Sitio base en Next.js 14 para blog de reviews de AI tools con integración de newsletter (Beehiiv) y optimizado para SEO y monetización con afiliados.

## Stack

- **Next.js 14** (App Router, SSG)
- **Tailwind CSS 3** (dark theme, custom design system)
- **Markdown** (gray-matter + remark) para blog posts
- **Beehiiv** integración para newsletter
- **Vercel** para deploy

## Setup rápido

```bash
# 1. Clonar/copiar el proyecto
cd ai-stack-site

# 2. Instalar dependencias
npm install

# 3. Desarrollo local
npm run dev
# → http://localhost:3000

# 4. Build de producción
npm run build
npm start
```

## Configuración

### 1. Datos del sitio
Editá `lib/config.js`:
- Nombre del sitio
- URL del dominio
- URL de Beehiiv newsletter
- Links de redes sociales

### 2. Newsletter (Beehiiv)
1. Creá cuenta en [beehiiv.com](https://beehiiv.com) (free hasta 2500 subs)
2. Copiá la URL de suscripción
3. Actualizá `newsletterUrl` en `lib/config.js`
4. (Opcional) Para form embebido: actualizá `PUBLICATION_ID` y `API_KEY` en `components/NewsletterCTA.js`

### 3. Agregar blog posts
Creá archivos `.md` en `content/posts/`:

```markdown
---
title: "Título del post"
excerpt: "Descripción corta para SEO y cards"
date: "2026-03-12"
tag: "review"  # review | comparison | tutorial | workflow
---

Contenido del post en Markdown...
```

Tags disponibles: `review`, `comparison`, `tutorial`, `workflow`

### 4. Links de afiliados
Reemplazá `YOUR_AFFILIATE_LINK_HERE` en los posts con tus links reales.
Cada post tiene disclosure de afiliados automático al final.

## Deploy en Vercel

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Configurar dominio custom en vercel.com/dashboard
```

O conectá el repo de GitHub directo en [vercel.com/new](https://vercel.com/new).

## Estructura del proyecto

```
ai-stack-site/
├── app/
│   ├── layout.js          # Root layout (header + footer)
│   ├── page.js            # Homepage
│   ├── globals.css         # Tailwind + custom styles
│   ├── not-found.js       # 404 page
│   ├── sitemap.js         # Auto-generated sitemap
│   ├── robots.js          # Robots.txt
│   ├── about/page.js      # About page
│   └── blog/
│       ├── page.js        # Blog listing
│       └── [slug]/page.js # Individual post
├── components/
│   ├── Header.js          # Navigation
│   ├── Footer.js          # Footer + disclosure
│   ├── PostCard.js        # Blog post card
│   └── NewsletterCTA.js   # Newsletter signup (2 variants)
├── content/
│   └── posts/             # Markdown blog posts
├── lib/
│   ├── config.js          # Site configuration
│   └── posts.js           # Markdown utilities
└── public/                # Static assets (favicon, OG images)
```

## Próximos pasos

1. **Registrar dominio** (Namecheap, Cloudflare, etc.)
2. **Crear cuenta Beehiiv** y configurar newsletter
3. **Aplicar a programas de afiliados** (GetResponse, Jasper, ElevenLabs, etc.)
4. **Escribir 3 posts más** antes de lanzar
5. **Deploy en Vercel** y configurar dominio
6. **Agregar analytics** (Plausible, Vercel Analytics, o Google Analytics)
7. **Crear favicon y OG image** para `/public/`
