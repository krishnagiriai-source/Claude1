# MRK Foods — Premium Gourmet Food Distributor Website

## Production-Grade Next.js 14 Website Platform

A world-class luxury website for **MRK Foods Private Limited** — India's leading importer and distributor of premium international gourmet food brands.

---

## 🏆 What's Included

### Pages Built
| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Cinematic hero, brand showcase, product categories, industries, testimonials, blog preview, CTA |
| About | `/about` | Company story, 27-year timeline, values, stats |
| Brands Index | `/brands` | Full brand portfolio grid with SEO |
| Brand Detail | `/brands/[brand]` | Individual pages for all 8 brands with full SEO |
| Products Index | `/products` | All product categories |
| Product Category | `/products/[category]` | Individual category pages |
| Industries | `/industries` | All 7 industries with alternating layout |
| Industry Detail | `/industries/[industry]` | Individual industry pages |
| Blog | `/blog` | SEO blog engine with featured post |
| Blog Post | `/blog/[slug]` | Full blog posts with structured data |
| Contact | `/contact` | Full enquiry form + contact cards |
| Careers | `/careers` | Open positions + culture |
| Search | `/search` | Smart product search with filters |
| AI Assistant | `/ai-assistant` | Full-page Claude-powered chatbot |
| 404 | Not Found | Branded error page |

### Brands with Individual Pages
- **Lee Kum Kee** — `/brands/lee-kum-kee`
- **Figaro** — `/brands/figaro`
- **Urbani Truffles** — `/brands/urbani`
- **Felchlin** — `/brands/felchlin`
- **Kewpie** — `/brands/kewpie`
- **Forno Bonomi** — `/brands/forno-bonomi`
- **Morinaga** — `/brands/morinaga`
- **La Valle** — `/brands/la-valle`

---

## 🛠 Technology Stack

- **Framework:** Next.js 14 (App Router, Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom luxury design tokens
- **Animations:** Framer Motion (hero slides, hover effects)
- **Fonts:** Cormorant Garamond (display) + Jost (sans)
- **AI Chatbot:** Claude Sonnet via Anthropic API
- **SEO:** Full metadata API, JSON-LD structured data, sitemap, robots.txt
- **Images:** Next.js Image with lazy loading and AVIF/WebP
- **Deployment:** Vercel (configured for Mumbai region `bom1`)

---

## 🎨 Design System

### Color Tokens
```css
--gold: #c9a84c          /* Primary accent */
--gold-light: #e2c44a    /* Shimmer highlight */
--gold-dark: #a8843a     /* Pressed state */
--obsidian: #0d0d0d      /* Rich black */
--cream: #faf9f6         /* Off-white background */
```

### Typography
- **Display:** Cormorant Garamond — all headlines, brand names
- **Body:** Jost — navigation, labels, body text, CTAs

### Key Design Patterns
- `glass-card` — glassmorphism cards
- `btn-gold` — shimmer gradient CTA buttons
- `section-label` — small caps category labels
- `gold-text` — gradient text effect
- `brand-card` — hover-lift product cards
- `img-zoom-container` — smooth image zoom on hover
- `luxury-link` — underline reveal hover

---

## 🔍 SEO Architecture

### Structured Data (JSON-LD)
Every page has appropriate schema markup:
- `Organization` — root layout
- `WebPage` — homepage
- `Brand` — each brand page
- `Article` — each blog post
- `CollectionPage` — brands index
- `BreadcrumbList` — all interior pages

### Target Keywords Covered
50+ high-intent commercial keywords including:
- `olive oil supplier India`
- `truffle supplier India`
- `gourmet food importer India`
- `Lee Kum Kee distributor India`
- `restaurant ingredient supplier Mumbai`
- `HORECA food distributor India`
- `five star hotel ingredient supplier India`
- `cloud kitchen ingredient supplier India`
- (see full list in `lib/data.ts`)

### Technical SEO
- Clean URL structure (`/brands/figaro` not `/brands?id=figaro`)
- Canonical tags on every page
- Dynamic sitemap at `/sitemap.xml` (auto-generates all URLs)
- Robots.txt at `/robots.txt`
- OpenGraph + Twitter card metadata on all pages
- Speakable schema for voice/AEO optimization
- Image alt tags on every image

---

## 🤖 AI Assistant

The AI chatbot is powered by **Claude Sonnet** (claude-sonnet-4-20250514) and:
- Available as a floating button on every page
- Has a dedicated full-page interface at `/ai-assistant`
- Is configured with MRK Foods product knowledge via system prompt
- Handles: product enquiries, brand info, sourcing questions, partnership enquiries
- Directs pricing questions to the sales team

---

## 🚀 Deployment Instructions

### 1. Clone and Install

```bash
git clone <your-repo>
cd mrk-foods
npm install
```

### 2. Environment Variables

Create `.env.local`:

```env
# Required for AI Assistant
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Optional — Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Site URL
NEXT_PUBLIC_SITE_URL=https://www.mrkfoods.com
```

> **Note:** The AI Assistant uses the Anthropic API directly from the browser in this build. For production, move the API call to a Next.js API route (`/app/api/chat/route.ts`) to protect the key.

### 3. Local Development

```bash
npm run dev
# Visit http://localhost:3000
```

### 4. Production Build

```bash
npm run build
npm run start
```

### 5. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

**Vercel Settings:**
- Framework: Next.js
- Root Directory: `./`
- Build Command: `npm run build`
- Region: `bom1` (Mumbai) — already set in `vercel.json`

---

## 📁 Project Structure

```
mrk-foods/
├── app/
│   ├── layout.tsx              # Root layout with SEO metadata
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Design system & utilities
│   ├── sitemap.ts              # Dynamic sitemap generation
│   ├── robots.ts               # Robots.txt
│   ├── not-found.tsx           # 404 page
│   ├── about/page.tsx
│   ├── brands/
│   │   ├── page.tsx            # Brand index
│   │   └── [brand]/page.tsx    # Dynamic brand pages
│   ├── products/
│   │   ├── page.tsx            # Products index
│   │   └── [category]/page.tsx # Dynamic category pages
│   ├── industries/
│   │   ├── page.tsx            # Industries index
│   │   └── [industry]/page.tsx # Dynamic industry pages
│   ├── blog/
│   │   ├── page.tsx            # Blog index
│   │   └── [slug]/page.tsx     # Dynamic blog posts
│   ├── contact/page.tsx
│   ├── careers/page.tsx
│   ├── search/page.tsx         # Smart product search
│   └── ai-assistant/page.tsx   # Full AI chat interface
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Sticky nav with dropdowns
│   │   └── Footer.tsx          # Full footer with newsletter
│   ├── sections/
│   │   ├── HeroSection.tsx     # Cinematic slideshow hero
│   │   ├── CompanyIntroSection.tsx
│   │   ├── BrandsShowcase.tsx
│   │   ├── ProductCategoriesSection.tsx
│   │   ├── IndustriesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── BlogPreviewSection.tsx
│   │   └── ContactCTASection.tsx
│   └── ui/
│       └── AIAssistant.tsx     # Floating chatbot
│
├── lib/
│   └── data.ts                 # All brand, product, industry & blog data
│
├── public/
│   ├── manifest.json           # PWA manifest
│   └── brands/                 # Brand logo assets (add here)
│
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── vercel.json                 # Vercel deployment config
└── package.json
```

---

## 📸 Adding Real Images

Currently using high-quality Unsplash placeholders. To add real brand images:

1. Add logo files to `/public/brands/`:
   - `lee-kum-kee-logo.png`
   - `figaro-logo.png`
   - `urbani-logo.png`
   - `felchlin-logo.png`
   - `kewpie-logo.png`
   - `forno-bonomi-logo.png`
   - `morinaga-logo.png`
   - `la-valle-logo.png`

2. Update `brand.image` in `lib/data.ts` to use real product photography

3. Add MRK Foods logo at `/public/logo.png` and `/public/logo-dark.png`

---

## 📧 Integrating the Contact Form

The contact form currently uses `onSubmit={(e) => e.preventDefault()}` as a placeholder.

**To connect to a real backend, replace with one of:**

### Option A — Resend (Recommended)
```bash
npm install resend
```
Create `/app/api/contact/route.ts` and call Resend API.

### Option B — Formspree
Replace form action with Formspree endpoint.

### Option C — HubSpot / Salesforce CRM
Use HubSpot Forms API for direct CRM integration.

---

## 🔒 Moving AI to Server-Side (Recommended for Production)

Create `/app/api/chat/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const { messages } = await req.json()
  
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })
  
  const data = await response.json()
  return NextResponse.json(data)
}
```

Then update `AIAssistant.tsx` to call `/api/chat` instead of the Anthropic API directly.

---

## 📊 Performance Optimizations

- Next.js Image with automatic WebP/AVIF conversion
- Font subsetting via `next/font/google`
- `optimizePackageImports` for lucide-react and framer-motion
- Server components by default (client components only where needed)
- Static generation for all brand, product, industry and blog pages
- `compress: true` in Next.js config
- Security headers via `next.config.js`

---

## 🎯 Post-Launch SEO Checklist

- [ ] Submit sitemap to Google Search Console
- [ ] Verify domain in Google Search Console
- [ ] Add `NEXT_PUBLIC_GA_ID` for Google Analytics
- [ ] Connect Google Business Profile
- [ ] Set up Google Search Console alerts
- [ ] Implement hreflang if adding Hindi content
- [ ] Register on IndiaMart/TradeIndia for B2B backlinks
- [ ] Submit to Bing Webmaster Tools
- [ ] Add real chef photos and product photography
- [ ] Write 2 blog posts per month for content velocity

---

## 📞 MRK Foods Contact

- **Sales:** sales@mrkfoods.com
- **Phone:** +91 22 1234 5678
- **HQ:** Mumbai, Maharashtra, India

---

*Built with Next.js 14, TypeScript, Tailwind CSS and Claude AI*
