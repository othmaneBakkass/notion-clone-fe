# Notion Clone - Frontend

A modern Notion-like application built with React, TypeScript, and Tailwind CSS.

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router 7** - Client-side routing
- **Tailwind CSS 4** - Styling
- **TanStack Query** - Server state management
- **Zustand** - Client state management
- **Lucide React** - Icons

## Prerequisites

- **Node.js** 18+ 
- **pnpm** (recommended package manager)

## Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd notion-clone/fe
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── home/           # Home page components
│   ├── layouts/        # Layout components
│   └── ui/             # Reusable UI components
├── lib/                # Utilities and configurations
│   ├── store/          # Zustand store
│   ├── tanstack-query/ # React Query setup
│   ├── types.ts        # TypeScript types
│   └── utils.ts        # Utility functions
├── paths.tsx           # Route definitions
├── router.tsx          # Router configuration
└── main.tsx           # Application entry point
```

## Path Aliases

- `@/*` - `./src/*`
- `@components/*` - `./src/components/*`
- `@ui/*` - `./src/components/ui/*`