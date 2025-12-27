# Goshed.ai - AI-Powered IT & Security Platform

## Overview

Goshed.ai is a marketing and lead generation website for an AI-powered IT services company targeting small businesses. The platform showcases services including business process automation, managed IT, cybersecurity, and web development. This is a full-stack React/Express application with a PostgreSQL database backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite with custom plugins for Replit integration

The frontend follows a component-based architecture with:
- `/client/src/pages/` - Route-level page components (home, services, about, etc.)
- `/client/src/components/sections/` - Reusable landing page sections (Hero, Services, CTA, etc.)
- `/client/src/components/layout/` - Layout components (Navbar, Footer)
- `/client/src/components/ui/` - shadcn/ui primitive components

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful routes prefixed with `/api`
- **Development**: tsx for TypeScript execution, Vite dev server for HMR

The server uses a modular structure:
- `server/index.ts` - Express app setup with middleware
- `server/routes.ts` - API route registration
- `server/storage.ts` - Data access layer with storage interface pattern
- `server/vite.ts` - Development server integration
- `server/static.ts` - Production static file serving

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `/shared/schema.ts` using Drizzle table definitions
- **Validation**: Zod schemas generated via drizzle-zod
- **Migrations**: Managed via `drizzle-kit push`

Currently implements an in-memory storage adapter (`MemStorage`) that can be swapped for database storage using the `IStorage` interface pattern.

### Build System
- **Client Build**: Vite outputs to `dist/public`
- **Server Build**: esbuild bundles server code to `dist/index.cjs`
- **Dependency Bundling**: Select dependencies are bundled to reduce cold start times

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **connect-pg-simple**: Session storage for Express sessions

### UI Libraries
- **Radix UI**: Accessible component primitives (dialog, dropdown, tabs, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel component
- **cmdk**: Command palette component

### Development Tools
- **Replit Plugins**: Dev banner, cartographer, runtime error overlay
- **PostCSS/Autoprefixer**: CSS processing

### Fonts
- **Google Fonts**: Space Grotesk (display) and Inter (body) loaded via CDN