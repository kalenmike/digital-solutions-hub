# AGENTS.md - Developer Guidelines for Digital Solutions Hub

## Project Overview

This is a Nuxt 4 + Vue 3 + TypeScript project using @nuxt/ui (Tailwind CSS). It's a static site deployed to GitHub Pages with content managed via @nuxt/content and SQLite.

## Commands

### Development
```bash
pnpm dev          # Start dev server with .env.local
pnpm build        # Build for production (NUXT_ENV=production)
pnpm generate     # Generate static site
pnpm preview      # Preview production build locally
```

### Linting & Type Checking
```bash
pnpm lint         # Run ESLint
pnpm typecheck    # Run TypeScript check (nuxt typecheck)
```

### Deployment
```bash
pnpm pages        # Build and deploy to GitHub Pages
pnpm lighthouse   # Run Lighthouse audit (requires dev server running)
```

### Tests
Tests are written using Vitest and jsdom. Run them with:
```bash
pnpm test         # Run all tests (watch mode)
pnpm test:run     # Run tests once (no watch)
```

Test files should be placed in the `tests/` directory with `.test.ts` extension.

## Code Style Guidelines

### General Principles

- **No comments** unless explicitly required by the user
- Use **TypeScript** for all files - no plain JavaScript
- Use **Vue 3 Composition API** with `<script setup lang="ts">`
- Follow **ESLint** rules (configured in `eslint.config.mjs`)

### Imports

```typescript
// External imports (Nuxt UI, Vue, etc.)
import { ref, computed } from "vue"
import type { FooterColumn } from "@nuxt/ui"

// Internal imports (components, composables)
import AppLogo from "~/components/AppLogo.vue"
import { useSecureEmail } from "~/composables/useSecureEmail"
```

- Use `~` alias for project root (Nuxt default)
- Order imports: external first, then internal
- Group imports logically within each section
- Use type imports (`import type { ... }`) when only using types

### Naming Conventions

| Element | Convention | Example |
|---------|------------|---------|
| Components | PascalCase | `AppLogo.vue`, `BlogHeader.vue` |
| Pages | kebab-case | `blog/[...slug].vue`, `contact.vue` |
| Composables | camelCase (use prefix) | `useSecureEmail.ts` |
| Props | camelCase | `coverImage`, `readingTime` |
| Variables | camelCase | `isRevealed`, `email` |
| Constants | PascalCase | `navItems`, `footerNav` |
| CSS Classes | kebab-case | `.animate-grid`, `.prose` |

### Component Structure

```vue
<script setup lang="ts">
// 1. Imports
import type { SomeType } from "@nuxt/ui"
const route = useRoute()
const config = useRuntimeConfig()

// 2. Reactive state (useState, ref, computed)
const isOpen = useState("modal-state", () => false)

// 3. Data fetching (useAsyncData, queryCollection)
const { data: posts } = await useAsyncData(() =>
  queryCollection("blog").all()
)

// 4. Methods and lifecycle
const handleClick = () => { ... }
onMounted(() => { ... })

// 5. SEO metadata
useSeoMeta({ ... })
</script>

<template>
  <!-- Template content -->
</template>

<style scoped>
/* Component-specific styles (rarely needed with Tailwind) */
</style>
```

### TypeScript

- Always define **proper types** for props, return values, and function parameters
- Use **Zod schemas** for content collections (see `content.config.ts`)
- Leverage Nuxt's auto-imported types (`ref`, `computed`, `PropType`, etc.)
- Avoid `any` - use `unknown` or proper generics when type is uncertain

```typescript
// Good
interface ServiceItem {
  icon: string
  title: string
  description: string
}
const services: ServiceItem[] = [...]

// Avoid
const services = [...] // No type annotation
```

### Template Conventions

- Use **v-bind** for passing props: `<UPageFeature v-bind="item" />`
- Use **v-if/v-else** for conditional rendering
- Always provide **:key** in v-for loops
- Use semantic HTML elements inside components
- Prefer Tailwind utility classes over custom CSS

### Error Handling

- Use **try/catch** for async operations when needed
- Handle missing data gracefully with `v-if` checks
- Provide fallback UI for data loading states

```typescript
// Data fetching with error handling
const { data: post } = await useAsyncData(() =>
  queryCollection("blog").path(route.path).first()
)

// Template with fallback
<UPageSection v-if="post">
  <!-- content -->
</UPageSection>
<UPageSection v-else>
  <div>Post not found</div>
</UPageSection>
```

### Tailwind CSS

- Use **Tailwind CSS 4** syntax (using `@import "tailwindcss"` and `@theme`)
- Custom theme colors defined in `app/assets/css/main.css`
- Use `@nuxt/ui` components and their props instead of raw HTML
- Use **Iconify** icons: `icon="i-lucide-rocket"` or `icon="i-simple-icons-github"`

```vue
<!-- Nuxt UI Button -->
<UButton
  label="Book a Call"
  icon="i-lucide-rocket"
  color="primary"
  variant="ghost"
/>
```

### Content Collections

Define schemas in `content.config.ts` using Zod:

```typescript
import { defineContentConfig, defineCollection, z } from "@nuxt/content"

export default defineContentConfig({
  collections: {
    blog: defineCollection({
      type: "page",
      source: "blog/**",
      schema: z.object({
        date: z.string(),
        description: z.string(),
        tags: z.array(z.string()),
        // ... other fields
      }),
    }),
  },
})
```

### ESLint Configuration

The project uses `@nuxt/eslint` with stylistic rules:
- **Commas**: No trailing commas (`commaDangle: "never"`)
- **Braces**: 1TBS style (`braceStyle: "1tbs"`)

### Git Conventions

- **Do not commit** changes unless explicitly requested
- Never commit secrets or `.env` files
- Use meaningful commit messages when committing

### File Organization

```
app/
├── app.vue              # Root layout
├── app.config.ts        # App configuration
├── assets/
│   └── css/
│       ├── main.css     # Global styles + Tailwind
│       └── animations.css
├── components/          # Vue components
│   ├── index/          # Landing page components
│   ├── blog/           # Blog-specific components
│   └── content/        # Content renderer components
├── composables/         # Vue composables (use*)
├── content/            # Markdown content
│   ├── blog/
│   └── case-studies/
├── directives/         # Vue directives
├── error.vue           # Error page
├── pages/              # Route pages
│   ├── blog/
│   └── index.vue
└── plugins/            # Nuxt plugins
```

## Environment Variables

Create a `.env.local` file for local development:
```bash
NUXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Adding New Features

1. Create components in `app/components/`
2. Add pages in `app/pages/`
3. Define content schemas in `content.config.ts`
4. Run `pnpm lint` and `pnpm typecheck` before committing
