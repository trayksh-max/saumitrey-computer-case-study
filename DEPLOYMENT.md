# Deployment Guide - Saumitrey Computer

**Last Updated**: June 14, 2026  
**Project**: Saumitrey Computer Website  
**Tech Stack**: Next.js 15, React, TypeScript, Tailwind CSS

---

## 1. Project Setup & Local Development

### Prerequisites
- **Node.js**: 18.17 or later
- **npm**: 9.0 or later (or yarn/pnpm)
- **Git**: For version control

### Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd FALTU\ BUSINESS
npm install
```

### Running Locally

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

**Development Features**:
- Hot module replacement (HMR)
- Fast refresh on file changes
- Built-in ESLint checking
- TypeScript type checking

### Stopping the Dev Server

Press `Ctrl+C` in the terminal where the dev server is running.

---

## 2. Building the Project

### Production Build

Create an optimized production build:

```bash
npm run build
```

**Build Output**:
- Compiles all TypeScript files
- Runs full type checking
- Optimizes all routes
- Pre-renders static pages
- Minifies CSS and JavaScript

**Build Time**: ~3-5 seconds

**Success Indicator**: 
```
✓ Compiled successfully
✓ Collecting page data
✓ Generating static pages (7/7)
```

### Preview Production Build Locally

After building, preview the production version:

```bash
npm run build
npm run start
```

The site will run at `http://localhost:3000` with production optimizations.

---

## 3. Deployment to Vercel

### Prerequisites
- Vercel account (free tier available at https://vercel.com)
- GitHub repository linked to Vercel
- Environment variables configured (if needed)

### Option A: Deploy from GitHub (Recommended)

**Initial Setup**:
1. Push the project to GitHub
2. Go to https://vercel.com/new
3. Import the GitHub repository
4. Click "Import"
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

**Automatic Deployments**:
- Each push to `main` branch automatically deploys to production
- Pull requests generate preview deployments
- No manual steps needed after initial setup

### Option B: Deploy with Vercel CLI

**Install Vercel CLI**:
```bash
npm install -g vercel
```

**First Deployment**:
```bash
vercel
```

Follow the prompts to:
- Log in to Vercel
- Link project to Vercel account
- Configure build settings (use defaults)
- Deploy to production

**Subsequent Deployments**:
```bash
vercel --prod
```

### Vercel Configuration

The project includes a `next.config.mjs` file that Vercel recognizes automatically.

**Current Settings**:
- **Framework**: Next.js
- **Build Command**: `npm run build`
- **Start Command**: `npm run start`
- **Install Command**: `npm install`
- **Output Directory**: `.next`

---

## 4. Environment Variables

### Current Status
✅ **No environment variables required** for this project

The site uses:
- Static content (no database)
- Phone and WhatsApp links embedded in code
- No API integrations
- No authentication

### If Adding Future Features

For future enhancements, environment variables should be added to:

**Local Development** (`.env.local`):
```bash
# Create this file in the project root (DO NOT COMMIT)
NEXT_PUBLIC_API_URL=your_value_here
```

**Production** (Vercel):
1. Go to Vercel Dashboard
2. Select the project
3. Settings → Environment Variables
4. Add variable name and value
5. Select which environments (Production, Preview, Development)
6. Save and redeploy

### Naming Convention
- `NEXT_PUBLIC_` prefix: Exposed to browser (use for public values only)
- No prefix: Server-only (secure for API keys, secrets)

---

## 5. Project Structure Overview

```
FALTU BUSINESS/
├── app/                           # Next.js App Router
│   ├── page.tsx                  # Homepage
│   ├── layout.tsx                # Root layout with metadata
│   ├── globals.css               # Global styles
│   ├── about/                    # About page
│   │   └── page.tsx
│   ├── contact/                  # Contact page
│   │   └── page.tsx
│   └── services/                 # Services page
│       └── page.tsx
│
├── components/                    # Reusable React components
│   └── ui/                       # UI component library
│       ├── badge.tsx            # Badge component
│       ├── button.tsx           # Button component
│       └── card.tsx             # Card component
│
├── lib/                          # Utility functions
│   └── utils.ts                 # Helper functions
│
├── public/                       # Static assets
│   └── (fonts, images, etc.)
│
├── reports/                      # Research and analysis documents
│   ├── proposal/                # Business proposal
│   └── research/                # Market research
│
├── case_studies/                # Portfolio case study
│   └── saumitrey_computer/
│       └── case_study.md
│
├── archive/                      # Archived files
│   ├── old_scripts/
│   └── scratch/
│
├── data/                         # Data files
│   ├── raw/
│   └── processed/
│
├── scripts/                      # Utility scripts
│   ├── digital_audit_pipeline.py
│   └── generate_lead_report.py
│
├── deliverables/                 # Project deliverables
├── docs/                         # Documentation
│
├── next.config.mjs              # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── postcss.config.mjs           # PostCSS configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # Project README
```

### Key Files

**Configuration**:
- `next.config.mjs` - Next.js build configuration
- `tailwind.config.ts` - Styling framework setup
- `tsconfig.json` - TypeScript compiler options
- `package.json` - Dependencies and scripts

**Pages**:
- `app/page.tsx` - Homepage (index route)
- `app/about/page.tsx` - About page
- `app/contact/page.tsx` - Contact page
- `app/services/page.tsx` - Services page

**Styling**:
- `app/globals.css` - Global styles (Tailwind directives)
- All inline styles use Tailwind utility classes

**Components**:
- `components/ui/badge.tsx` - Badge component
- `components/ui/button.tsx` - Button component
- `components/ui/card.tsx` - Card component

---

## 6. Maintenance Instructions

### Regular Tasks

#### Daily
- Monitor website performance
- Check for errors in Vercel deployment logs
- Review customer inquiries via WhatsApp/phone

#### Weekly
- Check Google Analytics (if configured)
- Review page performance metrics
- Verify all links are working

#### Monthly
- Update business hours if needed
- Review and respond to customer feedback
- Check for outdated content

### Making Content Updates

#### Update Business Information

**Phone or Address**:
1. Edit each page file (`/app/*/page.tsx`)
2. Update the constants at the top:
   ```typescript
   const phone = "09911430640";
   const whatsapp = `https://wa.me/91${phone}?...`;
   ```
3. Run `npm run build` to verify
4. Commit and push to GitHub (auto-deploys to Vercel)

**Working Hours**:
1. Edit `app/contact/page.tsx`
2. Update the `workingHours` array
3. Rebuild and deploy

**Services List**:
1. Edit `app/services/page.tsx`
2. Update the `services` array
3. Rebuild and deploy

#### Update Page Content

**Homepage**:
- Edit `app/page.tsx`
- Update trust stats, fears section, process steps, or services
- Rebuild and deploy

**Contact Page**:
- Edit `app/contact/page.tsx`
- Update FAQ items, visiting instructions, or directions
- Rebuild and deploy

**Services Page**:
- Edit `app/services/page.tsx`
- Update service descriptions or on-site service areas
- Rebuild and deploy

**About Page**:
- Edit `app/about/page.tsx`
- Update business story or promises
- Rebuild and deploy

### Deployment Workflow

**For Small Changes**:
```bash
# 1. Make changes locally
# 2. Test locally
npm run dev

# 3. Build to verify
npm run build

# 4. Commit changes
git add .
git commit -m "Update [section]: describe change"

# 5. Push to GitHub
git push origin main

# 6. Vercel auto-deploys (no manual action needed)
```

**For Large Changes**:
```bash
# 1. Create a new branch
git checkout -b feature/new-feature

# 2. Make changes and test
npm run dev

# 3. Build to verify
npm run build

# 4. Commit changes
git add .
git commit -m "Add/Update: describe changes"

# 5. Push branch to GitHub
git push origin feature/new-feature

# 6. Create Pull Request on GitHub
# (Vercel will create a preview deployment automatically)

# 7. Review preview at Vercel deployment URL

# 8. Merge to main when ready
# (Vercel auto-deploys to production)
```

### SEO Metadata Updates

Each page has SEO metadata in the `export const metadata` block:

```typescript
export const metadata: Metadata = {
  title: "Page Title | Saumitrey Computer",
  description: "Page description for search engines (150-160 characters)"
};
```

**Update Process**:
1. Edit the relevant page file
2. Update `metadata.title` and `metadata.description`
3. Keep descriptions under 160 characters
4. Include primary keywords
5. Rebuild and deploy

### Adding New Pages

**To add a new page**:

1. Create a folder: `app/new-page/`
2. Create `page.tsx` inside:

```typescript
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Title | Saumitrey Computer",
  description: "Page description..."
};

export default function NewPage() {
  return (
    <main className="min-h-screen">
      {/* Page content */}
    </main>
  );
}
```

3. Route will be accessible at `/new-page`
4. Add to navigation if needed
5. Rebuild and deploy

### Troubleshooting

#### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

#### TypeScript Errors
```bash
# Check for type issues
npm run build

# Fix any reported errors in files
# Re-run build
npm run build
```

#### Changes Not Appearing
1. Hard refresh browser: `Ctrl+Shift+R` (or `Cmd+Shift+R` on Mac)
2. Clear browser cache
3. Check Vercel deployment status in dashboard
4. Verify changes were pushed to GitHub

#### Vercel Deployment Failed
1. Check Vercel deployment logs in dashboard
2. Look for build errors in "Build Logs"
3. Fix issues locally and rebuild
4. Push fixed code to GitHub

---

## 7. Performance Optimization

### Current Performance
- **First Load JS**: ~103 KB (excellent)
- **Build Time**: ~3-5 seconds (fast)
- **Runtime**: No performance issues detected

### Monitoring

**Vercel Analytics** (recommended):
1. Go to Vercel Dashboard
2. Select project → Analytics
3. Monitor Core Web Vitals:
   - Largest Contentful Paint (LCP)
   - First Input Delay (FID)
   - Cumulative Layout Shift (CLS)

### Best Practices
- Keep bundle size under 200 KB
- Avoid adding heavy JavaScript libraries
- Use Next.js Image component for images
- Optimize images before uploading
- Use Tailwind CSS for styling (already done)

---

## 8. Security Checklist

✅ **Current Security**:
- Static site (no authentication needed)
- No database access
- No sensitive data stored
- HTTPS enabled by default on Vercel

**If Adding Features**:
- Never commit `.env.local` files
- Use Vercel's environment variables for secrets
- Validate all user input
- Keep dependencies updated:
  ```bash
  npm update
  npm audit
  ```

---

## 9. Backup & Version Control

### GitHub Repository
- All code is version controlled
- Every deployment tagged with git commit
- Revert to previous version if needed:
  ```bash
  git log                    # View commit history
  git revert <commit-hash>   # Revert specific commit
  ```

### Vercel Deployments
- Keep automatic deployments enabled
- Each commit gets a unique deployment URL
- Preview deployments for pull requests
- Production deployments on main branch

---

## 10. Support & Resources

### Documentation
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **React**: https://react.dev

### Helpful Commands

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Run production build
npm run lint             # Check for code issues

# Git
git status              # Check uncommitted changes
git log                 # View commit history
git diff                # See changes before committing

# Cleaning
rm -rf node_modules     # Delete dependencies
npm install             # Reinstall dependencies
rm -rf .next            # Clear build cache
```

### Deployment Checklist

Before deploying to production:
- [ ] Run `npm run build` locally (no errors)
- [ ] Test all pages locally with `npm run dev`
- [ ] Test on mobile device or browser dev tools
- [ ] Check all links work
- [ ] Verify phone number and address are current
- [ ] Commit changes: `git commit -m "..."`
- [ ] Push to GitHub: `git push origin main`
- [ ] Monitor Vercel deployment status
- [ ] Verify production site is live
- [ ] Test all pages on production URL

---

## Quick Start Reference

```bash
# First time setup
git clone <repository-url>
cd FALTU\ BUSINESS
npm install

# Local development
npm run dev                    # Browser: http://localhost:3000

# Before deployment
npm run build                  # Verify build succeeds
npm run start                  # Test production locally

# Deploy
git add .
git commit -m "Your message"
git push origin main           # Vercel auto-deploys

# View deployed site
# Production: https://saumitreycomputer.vercel.app
# (or custom domain if configured)
```

---

**For questions or issues, refer to the Next.js and Vercel documentation or contact your development team.**
