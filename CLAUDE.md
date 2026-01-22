# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Digital marketplace for selling pre-registered accounts. Currently a fresh Next.js 16 starter—no business logic implemented yet. The platform will evolve into a merchant-enabled marketplace where external sellers can list and sell account inventories.

## Commands

```bash
# Development
bun dev              # Start dev server (localhost:3000)

# Build & Production
bun run build        # Production build
bun start            # Start production server

# Code Quality
bun run lint         # Check with Biome (linting + formatting)
bun run format       # Auto-format with Biome
```

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Runtime**: Bun
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS 4
- **Linting/Formatting**: Biome
- **React**: v19 with React Compiler enabled

## Architecture

```
src/app/           # Next.js App Router (pages, layouts, API routes)
public/            # Static assets
```

**Path alias**: `@/*` maps to `./src/*`

## Code Style

Biome enforces code quality with:
- React and Next.js specific rules enabled
- 2-space indentation
- Auto-import organization

Run `bun run lint` before committing. The `suspicious/noUnknownAtRules` rule is disabled for Tailwind CSS compatibility.
