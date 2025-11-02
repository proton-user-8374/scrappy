# SmartFrame Web Scraper

## Overview

SmartFrame Web Scraper is a professional web application designed to extract image metadata from SmartFrame-enabled websites. The application uses Puppeteer to automate browser interactions, scraping image details including SmartFrame IDs, photographer information, location data, and file metadata. Results can be viewed in both grid and table formats and exported as JSON or CSV files.

The application follows a full-stack architecture with a React frontend using shadcn/ui components and an Express backend handling scraping operations, rate limiting, and data management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript and Vite as the build tool

**UI Component System**: 
- Built on shadcn/ui (New York variant) with Radix UI primitives
- Tailwind CSS for styling with custom design tokens
- Typography system uses Source Sans Pro and Roboto fonts via Google Fonts CDN
- Follows Material Design principles for data-dense applications

**State Management**:
- TanStack Query (React Query) for server state management
- React Hook Form with Zod validation for form handling
- Local component state for UI interactions

**Routing**: Wouter for client-side routing (lightweight alternative to React Router)

**Key Design Decisions**:
- Component-based architecture with reusable UI primitives
- Grid and table view modes for results display with live filtering
- Real-time progress updates via polling during scraping operations
- Responsive design with mobile-first approach

### Backend Architecture

**Framework**: Express.js with TypeScript running on Node.js

**Web Scraping Engine**:
- Puppeteer for headless browser automation
- Custom SmartFrameScraper class encapsulating scraping logic
- Configurable scraping parameters (max images, auto-scroll, delays)
- Progress tracking and error handling for long-running operations

**Storage Strategy**:
- In-memory storage implementation (MemStorage class)
- Interface-based design (IStorage) allows for future database integration
- Job-based architecture tracking scrape status and results

**API Design**:
- RESTful endpoints for scraping operations
- POST /api/scrape/start - Initiates scraping job
- GET /api/scrape/job/:id - Retrieves job status and results
- GET /api/scrape/history - Lists all scraping jobs
- GET /api/export/:id - Exports results in JSON or CSV format

**Rate Limiting**:
- Custom RateLimiter class with IP-based throttling
- Default: 5 requests per 60 seconds per IP
- Returns 429 status with retry-after information when exceeded

**Validation**:
- Zod schemas for runtime type validation
- Shared schema definitions between frontend and backend
- URL validation ensuring smartframe.com domain

### Data Storage Solutions

**Current Implementation**: In-memory storage using Map data structures

**Schema Design**:
- ScrapeJob: Tracks scraping operations with status, progress, and configuration
- ScrapedImage: Contains extracted metadata (ID, hash, photographer, location, etc.)
- ScrapeConfig: Defines scraping parameters and behavior

**Future Considerations**:
- Drizzle ORM configured for PostgreSQL integration
- Neon Database serverless PostgreSQL ready for deployment
- Migration system in place (drizzle-kit) for schema management
- Interface-based storage allows seamless migration from memory to database

### External Dependencies

**Third-party Services**:
- Google Fonts CDN for typography (Source Sans Pro, Roboto)
- SmartFrame.com as the target scraping platform

**Key Libraries**:
- Puppeteer: Headless browser automation for web scraping
- Radix UI: Accessible component primitives
- TanStack Query: Server state management
- Zod: Schema validation and type inference
- csv-stringify: CSV export functionality
- date-fns: Date formatting and manipulation

**Development Tools**:
- Vite: Build tool and development server
- TypeScript: Type safety across the stack
- Tailwind CSS: Utility-first styling
- ESBuild: Production bundling

**Deployment**:
- Configured for Replit hosting
- Replit-specific plugins for development experience
- Environment variable support for database connection

**Authentication**: None currently implemented (single-user application design)

**Design Reference**: Inspired by Octoparse and ParseHub for professional web scraping interfaces, with comprehensive design guidelines documented in design_guidelines.md