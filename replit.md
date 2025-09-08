# Overview

This is a web application called "Cupid's Arrow" - an AI-powered compatibility quiz that generates personalized roasts based on user responses. The app is a full-stack TypeScript application with a React frontend and Express backend. Users complete a personality quiz and receive humorous "roast" commentary along with compatibility scores for romance, life skills, and adulting abilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client is built with React 18 using Vite as the build tool and development server. The application uses TypeScript throughout and implements a single-page application (SPA) pattern with client-side routing via Wouter. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, styled with Tailwind CSS using a custom design system with CSS variables for theming.

State management is handled through React Query (TanStack Query) for server state and React's built-in useState/useEffect for local component state. The app stores quiz answers and results in sessionStorage for persistence across page navigation.

The frontend follows a page-based routing structure:
- Landing page with quiz introduction
- Multi-step quiz form with progress tracking
- Loading page with animated feedback during API processing
- Results page displaying the generated roast and scores

## Backend Architecture
The server is built with Express.js and TypeScript, following a RESTful API pattern. The main architecture consists of:

- **Route handlers**: Single POST endpoint `/api/generate-roast` for processing quiz submissions
- **Data validation**: Uses Zod schemas for type-safe request/response validation
- **Business logic**: Custom roast generation algorithm based on user demographics and responses
- **Storage layer**: Abstract interface (IStorage) with in-memory implementation (MemStorage) for user data
- **Development setup**: Vite middleware integration for hot module replacement in development

The server uses middleware for request logging, JSON parsing, and error handling. The roast generation logic includes demographic-specific humor tailored to different user categories (age, gender, relationship status).

## Build and Deployment
The application uses a monorepo structure with shared TypeScript schemas. The build process:
- Frontend: Vite builds the React app to `dist/public`
- Backend: esbuild bundles the Express server to `dist/index.js`
- Shared: Common types and validation schemas in the `shared` directory

The development environment runs both frontend and backend concurrently with hot reloading support.

## Database Design
Currently uses in-memory storage with a simple User interface containing id and username fields. The storage layer is abstracted through the IStorage interface, making it easy to swap implementations (the Drizzle ORM configuration suggests future PostgreSQL integration is planned).

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with hooks and concurrent features
- **Express.js**: Backend web server framework
- **TypeScript**: Type safety across the entire stack
- **Vite**: Frontend build tool and development server
- **Node.js**: Runtime environment

## UI and Styling
- **shadcn/ui**: Pre-built accessible component library
- **Radix UI**: Headless UI component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management

## State Management and Data Fetching  
- **TanStack React Query**: Server state management and caching
- **Wouter**: Lightweight client-side routing
- **React Hook Form**: Form state management with validation

## Validation and Type Safety
- **Zod**: Schema validation and type inference
- **@hookform/resolvers**: Zod integration with React Hook Form

## Database and ORM (Planned)
- **Drizzle ORM**: Type-safe SQL query builder and migrations
- **@neondatabase/serverless**: PostgreSQL serverless database client
- **connect-pg-simple**: PostgreSQL session store for Express

## Development and Build Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit-specific development tools

## Utility Libraries
- **clsx**: Conditional className utility
- **date-fns**: Date manipulation library
- **nanoid**: Unique ID generation
- **embla-carousel-react**: Carousel component library