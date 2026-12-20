# Fintuity Website

Modern, responsive, motion-enhanced financial services website for **Fintuity** — *Your Finance Partner, Focused on You.*

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run in development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Typecheck, lint, and production build
```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Project Structure

```text
fintuity-website/
├── src/
│   ├── app/
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   └── template.tsx
│   ├── components/
│   │   ├── footer/Footer.tsx
│   │   ├── forms/ContactForm.tsx
│   │   ├── illustrations/
│   │   │   ├── HeroFinancialScene.tsx
│   │   │   └── ServiceIllustrations.tsx
│   │   ├── navigation/Navbar.tsx
│   │   ├── sections/
│   │   │   ├── ApproachSection.tsx
│   │   │   ├── CtaSection.tsx
│   │   │   ├── HeroSection.tsx
│   │   │   ├── IntroSection.tsx
│   │   │   ├── PartnerStrip.tsx
│   │   │   ├── ServicesSection.tsx
│   │   │   ├── TestimonialSection.tsx
│   │   │   └── WhyChooseSection.tsx
│   │   ├── seo/JsonLd.tsx
│   │   └── ui/
│   │       ├── FintuityLogo.tsx
│   │       ├── MotionPrimitives.tsx
│   │       ├── SectionHeading.tsx
│   │       └── ServiceIcon.tsx
│   ├── data/
│   │   ├── company.ts
│   │   ├── navigation.ts
│   │   ├── services.ts
│   │   └── testimonials.ts
│   ├── lib/utils.ts
│   └── types/index.ts
├── .env.example
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to customize the canonical URL or connect a form-handling endpoint:

```env
NEXT_PUBLIC_FORM_ENDPOINT=
NEXT_PUBLIC_SITE_URL=https://www.fintuity.au
```

## Connecting the Contact Form

The contact form includes client-side validation and **does not pretend a message was submitted** when no backend is configured.

- **Without `NEXT_PUBLIC_FORM_ENDPOINT`**: After validating input, the form displays a transparent notice and provides a pre-filled `mailto:info@fintuity.au` button so visitors can still send their inquiry immediately.
- **With a free form backend**: Create a free form on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and set `NEXT_PUBLIC_FORM_ENDPOINT` to your endpoint URL (e.g., `https://formspree.io/f/your-form-id`).

No private API keys or credentials are required in frontend code.

## Brand Design Tokens

All global brand colors live in `src/app/globals.css` under `:root` (referencing the Fintuity brochure palette):
- Primary Teal: `#3B817C`
- Deep Navy: `#202D4B`
- Background: `#F7F8F6`
- Secondary Mint: `#A9DCCB`
- White: `#FFFFFF`

## Deployment

Recommended hosting platforms for Next.js App Router:
- **Vercel**: Import the repository and deploy with default Next.js settings.
- **Netlify**: Use the Next.js runtime plugin (`npm run build`).
- **Node.js server**: Run `npm run build` followed by `npm start`.
