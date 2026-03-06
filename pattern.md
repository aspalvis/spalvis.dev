## Prompt: Set Up a Static Portfolio/Business Website

Set up a new project following the exact pattern below. The site must be a **multi-page static website** with **perfect SEO**, built with **vanilla HTML + TypeScript + CSS** and **Vite** as the build tool. No frontend frameworks.

### 1. Project Initialization

Scaffold the project using Vite's official template:

```bash
npm create vite@latest PROJECT_NAME -- --template vanilla-ts
cd PROJECT_NAME
npm install
```

This gives you `package.json`, `tsconfig.json`, `index.html`, `src/main.ts`, `src/style.css`, and other boilerplate out of the box.

Then clean up the scaffolded files:
- Delete `src/counter.ts`, `src/typescript.svg`, and any demo content from `src/main.ts` and `src/style.css`
- Delete the demo content from `index.html` (keep the `<script type="module" src="/src/main.ts"></script>` tag)
- The generated `package.json` scripts (`dev`, `build`, `preview`) and `tsconfig.json` are good as-is — no changes needed

### 2. Vite Config (`vite.config.ts`)

Create `vite.config.ts` for multi-page app setup — list every HTML page as a separate entry point:

```typescript
import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        contact: resolve(__dirname, "contact.html"),
        // Add more pages here as needed
      },
    },
  },
});
```

### 3. Directory Structure

```
project-root/
├── public/           # Static assets (favicon, robots.txt, sitemap.xml)
├── src/
│   ├── main.ts       # Single TS entry point shared by all pages
│   └── style.css     # Single CSS file with all styles
├── index.html        # Home page (root level, NOT in src/)
├── contact.html      # Contact page (root level)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

HTML files live at the project root (not in `src/`). All pages reference the same entry point: `<script type="module" src="/src/main.ts"></script>`.

### 4. SEO Requirements (CRITICAL — every page must have ALL of these)

Every HTML page must include in `<head>`:

1. **Basic meta tags:**
   - `<meta charset="UTF-8">`
   - `<meta name="viewport" content="width=device-width, initial-scale=1.0">`
   - Unique, descriptive `<title>` (50-60 chars, with keywords)
   - `<meta name="description" content="...">` (150-160 chars, unique per page)
   - `<meta name="keywords" content="...">`
   - `<meta name="author" content="...">`
   - `<link rel="canonical" href="https://DOMAIN/PAGE_PATH">`

2. **Open Graph tags** (for social sharing):
   ```html
   <meta property="og:title" content="Page Title">
   <meta property="og:description" content="Page description">
   <meta property="og:type" content="website">
   <meta property="og:url" content="https://DOMAIN/PAGE_PATH">
   <meta property="og:locale" content="en_US">
   ```

3. **JSON-LD Structured Data** on the home page (adapt the `@type` to match the site purpose — Person, Organization, LocalBusiness, etc.):
   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "Person",
     "name": "...",
     "jobTitle": "...",
     "url": "https://DOMAIN",
     "address": { "@type": "PostalAddress", "addressLocality": "...", "addressCountry": "..." },
     "knowsAbout": ["..."]
   }
   </script>
   ```

4. **`<html lang="en">`** on every page.

5. Add a `robots.txt` and `sitemap.xml` in the `public/` folder.

### 5. HTML Page Pattern

Every page follows this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- All SEO meta tags from section 5 -->

  <!-- Font optimization -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script type="module" src="/src/main.ts"></script>
</head>
<body>

  <!-- Fixed header with navigation -->
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="logo">SITE NAME</a>
      <button class="nav-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <nav class="main-nav" aria-label="Main navigation">
        <ul>
          <li><a href="/#section">Link</a></li>
          <li><a href="/contact.html" class="nav-cta">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main>
    <!-- Page-specific content with semantic HTML5 -->
    <!-- Use <section>, <article>, <aside> appropriately -->
    <!-- Use ARIA labels on interactive elements -->
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-links">
        <!-- Social & page links with rel="noopener noreferrer" on external links -->
      </div>
      <p class="footer-copy">&copy; 2026 NAME. All rights reserved.</p>
    </div>
  </footer>

</body>
</html>
```

### 6. CSS Architecture (`src/style.css`)

Single CSS file organized in this order:

1. **CSS custom properties** in `:root` for theming (colors, not magic numbers)
2. **Reset & base** (box-sizing, smooth scroll, font-smoothing)
3. **Utility classes** (`.container` max-width 1120px, `.btn`, `.btn-primary`, `.btn-outline`)
4. **Header** — fixed, glassmorphism (`backdrop-filter: blur(12px)`), scroll shadow via `.scrolled` class
5. **Section styles** — hero (full-viewport, dark background), content sections (100px vertical padding), cards with rounded corners, shadows, hover lift (`translateY(-6px)`)
6. **Contact page** — form with validation states, two-column grid, info sidebar
7. **Footer** — dark background, flexbox layout
8. **Responsive breakpoints** at bottom:
   - `@media (max-width: 1024px)` — 2-column grids
   - `@media (max-width: 768px)` — 1-column grids, mobile nav drawer

Key design tokens:
- Font: "Inter" with system font fallbacks
- Border radius: 8px–24px
- Shadows: subtle `rgba(0,0,0,0.04)` to `rgba(0,0,0,0.1)`
- Transitions: 0.2s–0.3s
- Use `clamp()` for fluid typography on headings
- Mobile nav: slide-in drawer from right, 280px wide

### 7. TypeScript (`src/main.ts`)

```typescript
import "./style.css";

// Mobile nav toggle
const navToggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
const mainNav = document.querySelector<HTMLElement>(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.classList.toggle("active", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Header scroll shadow
const header = document.querySelector<HTMLElement>(".site-header");
if (header) {
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
}

// Contact form validation (only runs on contact page)
const contactForm = document.querySelector<HTMLFormElement>("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const fields = contactForm.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      "input[required], textarea[required]"
    );
    fields.forEach((field) => {
      const error = field.parentElement?.querySelector<HTMLElement>(".form-error");
      field.classList.remove("error");
      if (error) error.textContent = "";
      if (!field.value.trim()) {
        valid = false;
        field.classList.add("error");
        if (error) error.textContent = `${field.labels?.[0]?.textContent || "This field"} is required.`;
      } else if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        valid = false;
        field.classList.add("error");
        if (error) error.textContent = "Please enter a valid email address.";
      }
    });
    const status = document.querySelector<HTMLElement>("#form-status");
    if (valid && status) {
      status.className = "form-status success";
      status.textContent = "Thank you! Your message has been sent.";
      contactForm.reset();
    }
  });
}
```

### 8. Key Principles

- **Zero production dependencies** — only `typescript` and `vite` as devDependencies
- **No frameworks** — vanilla HTML/CSS/TypeScript only
- **Semantic HTML5** — proper use of `<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **Accessible** — ARIA labels, `aria-expanded`, `aria-live="polite"` on form errors, `aria-current="page"` on active nav links
- **Performance** — preconnect for fonts, `display=swap`, passive scroll listeners, asset hashing by Vite, minimal JS
- **SEO-first** — unique title/description per page, canonical URLs, Open Graph, JSON-LD structured data, `lang` attribute

### 9. Content to Customize

Replace these placeholders with actual content:
- `PROJECT_NAME` — npm package name
- `DOMAIN` — the production domain (used in canonical URLs and OG tags)
- `SITE NAME` — displayed in header logo and footer
- Person/business details in structured data
- Page content (hero text, about section, skills/services, projects/portfolio)
- Color palette in CSS variables (use https://huemint.com for generation)
- Social media links

Make sure `npm run build` passes with zero errors before finishing.
