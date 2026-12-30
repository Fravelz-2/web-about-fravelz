<p align="center">
  <a href="README.md">Español</a> · <a href="README.en.md">English</a>
</p>

<h1 align="center">About Fravelz</h1>

<p align="center">
  <img src="public/images/image-hero.png" alt="Opening image of the personal piece" width="100%">
</p>

<p align="center">One personal site: scroll film, web projects, life, phases, and contact.</p>

Live at [web-about-fravelz.vercel.app](https://web-about-fravelz.vercel.app). Absorbs what used to be `fravelz-tanstack-web` (identity, values, worlds, hobbies, and the 9 life phases) and `WEB-Time` (life grid and time tools).

<p align="center">
  <a href="https://github.com/Fravelz-2/web-about-fravelz/actions/workflows/ci.yml"><img src="https://github.com/Fravelz-2/web-about-fravelz/actions/workflows/ci.yml/badge.svg" alt="CI status"></a>
</p>

## Features

- Interactive scroll film.
- Projects: my web profiles (web portfolio, 3D portfolio, FV, and GitHub profile).
- Values: values, milestones, worlds, and hobbies. The home also shows your life in weeks and the 9 phases.
- `/`: home with the tools (life phases with countdowns, Pomodoro, timers, and world clocks; formerly `WEB-Time`) and `/herramientas/*` for each one.
- Menu pages, each on its own route: `/proyectos`, `/valores`, `/conectar`, and `/vida` (the scroll film; `/perfil` and `/pelicula` redirect to `/vida`). The 9 life phases live on the home `/`, between the image and each phase countdown.
- CI via `ci.yml` and `pnpm test:e2e`.

> [!NOTE]
> The public code portfolio remains a separate site (`WEB-Fravelz`). This is the unified personal piece.

## Quick start

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

> [!NOTE]
> The four `NEXT_PUBLIC_FIREBASE_*` keys are only needed to read the life signal. Without them the grid still draws and shows "No signal yet". Jarvis writes that signal with `/vivo`; this site only reads it.

## License

This repository does not include a license file.
