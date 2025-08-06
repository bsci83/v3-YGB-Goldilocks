# YourGreenBook V3 - The Goldilocks Rebuild

A clean, focused rebuild of the YourGreenBook Black Business Directory using the Goldilocks Framework.

## 🎯 Project Status
- **Files**: 21 source files (under 50 limit ✅)
- **Lines**: ~1,500 total (under 8,000 limit ✅)
- **Goldilocks Score**: 85/100 ⭐
- **Status**: Ready for initial deployment
- **Repository**: https://github.com/bsci83/v3-YGB-Goldilocks

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev
# or use the helper script to avoid "2" issue:
./dev.sh

# Check project health
./goldilocks-check.sh
```

## 📊 The Goldilocks Framework

This project follows strict file and complexity limits:
- Maximum 50 files
- Maximum 200 lines per file
- Zero 'any' types
- Ship weekly

See `THE-GOLDILOCKS-FRAMEWORK.md` for full methodology.

## 🏗️ Tech Stack
- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- Supabase (Database + Auth)

## 📁 Project Structure
```
src/
├── app/          # Next.js app routes
├── components/   # Reusable components
├── lib/          # Utilities and helpers
└── server/       # API and backend (coming soon)
```

## 🔧 Git Setup

To push to GitHub, you'll need to set up authentication:

```bash
# Option 1: Use GitHub CLI (recommended)
gh auth login

# Option 2: Use Personal Access Token
# Create token at: https://github.com/settings/tokens
# Then push with:
git push https://<token>@github.com/bsci83/v3-YGB-Goldilocks.git main

# Option 3: Set up SSH key
# Follow: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
```

## 🚢 Deployment

The easiest way to deploy is using Vercel:

1. Push code to GitHub (see Git Setup above)
2. Visit [Vercel](https://vercel.com/new)
3. Import the GitHub repository
4. Deploy with default settings

## 📈 Next Steps

Week 1 Goals:
- [x] Initial setup with Next.js
- [x] Business directory page
- [x] Business detail pages
- [ ] Connect to Supabase
- [ ] Add search functionality
- [ ] Deploy to production

See `CLAUDE.md` for complete roadmap.