<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">About Fravelz</h1>

<p align="center">
  <img src="public/images/image-hero.png" alt="Imagen de apertura de la pieza personal" width="100%">
</p>

<p align="center">Una sola web personal: vida (película de scroll), proyectos, valores, fases y contacto.</p>

Sitio en [web-about-fravelz.vercel.app](https://web-about-fravelz.vercel.app). Absorbe lo que antes eran `fravelz-tanstack-web` (identidad, valores, mundos, hobbies y 9 fases) y `WEB-Time` (cuadrícula de vida y herramientas de tiempo).

<p align="center">
  <a href="https://github.com/Fravelz-2/web-about-fravelz/actions/workflows/ci.yml"><img src="https://github.com/Fravelz-2/web-about-fravelz/actions/workflows/ci.yml/badge.svg" alt="Estado de CI"></a>
</p>

<p align="center">
  <a href="https://skillicons.dev">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&theme=dark&perline=6">
      <source media="(prefers-color-scheme: light)" srcset="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&theme=light&perline=6">
      <img alt="Next.js, React, TypeScript, Tailwind, pnpm, GitHub Actions" src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind,pnpm,githubactions&perline=6">
    </picture>
  </a>
</p>

## Características

- Vida: película interactiva de scroll (historia íntima).
- Proyectos: mis webs y perfiles (portafolio web, portafolio 3D, FV y perfil de GitHub).
- Valores: valores, hitos, mundos y hobbies. La home incluye tu vida en semanas y las 9 fases.
- `/`: inicio con las herramientas (fases de vida con cuenta regresiva, Pomodoro, temporizadores y hora mundial; antes `WEB-Time`) y `/herramientas/*` para cada una.
- Páginas del menú, cada una en su ruta: `/proyectos`, `/valores`, `/conectar` y `/vida` (la película de scroll; `/perfil` y `/pelicula` redirigen a `/vida`). Las 9 fases viven en la home `/`, entre la imagen y la cuenta regresiva de cada fase.
- CI en `ci.yml` y `pnpm test:e2e`.

> [!NOTE]
> El portafolio de código / trabajo público sigue siendo otro sitio (`WEB-Fravelz`). Esta es la pieza personal unificada.

## Tecnologías

- **Next.js y React** — la pieza.
- **GSAP + Lenis** — scroll y revelados.
- **Iconify** — iconos (mismo estilo de IDs que icons0).
- **Firebase (solo lectura)** — la señal de vida de la cuadrícula (`proofOfLife/fravelz`).
- **pnpm** — `pnpm dev` y `pnpm test:e2e`.

## Inicio rápido

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!NOTE]
> Las cuatro claves `NEXT_PUBLIC_FIREBASE_*` solo hacen falta para leer la señal de vida. Sin ellas la cuadrícula se dibuja igual y muestra «Aún no hay señal». Esa señal la escribe Jarvis con `/vivo`; esta web solo la lee.

## Uso

`pnpm dev` recorre la pieza en local. `pnpm ci` es el chequeo que agrupa el repo.

## Contribuir

Repositorio de [Fravelz-2](https://github.com/Fravelz-2).

## Licencia

Este repositorio no incluye un archivo de licencia.
