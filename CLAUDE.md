# CLAUDE.md - YourGreenBook V3
## The Goldilocks Rebuild - Just Right This Time

**Project**: YourGreenBook V3 - Black Business Directory
**Approach**: Goldilocks Framework (20-50 files max)
**Timeline**: 2 weeks to revenue-generating product
**Current Status**: Fresh start (0 files, infinite possibility)

---

## 🎯 WHY V3 EXISTS (The Truth)

**V1 Failed**: Too simple, didn't solve real problems
**V2 Failed**: 688 files, 200k lines, never shipped
**V3 Will Succeed**: Goldilocks Zone - Just Right

### What We Learned:
- More files ≠ better product
- Perfect code ≠ shipped code  
- Complex architecture ≠ good architecture
- 40 good files > 600 broken files

---

## 📊 V3 GOLDILOCKS METRICS (Track Daily)

```yaml
Current Status:
  Files: 0 / 50 (max)
  Lines: 0 / 8,000 (max)
  Goldilocks Score: N/A (target: >80)
  Deploy Status: Not started
  Days Until Ship: 7

Red Lines (Stop if hit):
  Files > 50: STOP adding features
  Any types > 0: STOP and fix
  Build broken > 1 day: STOP and fix
  Haven't shipped in 7 days: STOP and ship something
```

---

## 🏗️ WHAT WE'RE BUILDING (The Full Vision, Incrementally)

### Core MVP (Week 1) - 30 files max
```
1. Business Directory Foundation
   - List of businesses (real data)
   - Search by name/category
   - Business profile pages
   - Reviews & ratings
   - Contact information

2. User Platform
   - Sign up/Login (Supabase Auth)
   - Save favorites
   - Leave reviews
   - User profiles

SHIP FRIDAY - Foundation for everything else.
```

### Revenue & Business Tools (Week 2) - 45 files max
```
3. Business Dashboard
   - Claim business ($)
   - Full dashboard (analytics, customers, orders)
   - Edit business info
   - Respond to reviews
   - View detailed analytics ($)

4. Monetization Engine
   - Stripe integration
   - Featured listings ($29/mo)
   - Verified badge ($)
   - Premium business tiers
   - Transaction processing

MONETIZE BY WEEK 2 - Start revenue flow.
```

### The Full Platform (Months 2-6) - Stay under 50 files
```
Month 2: Community & Events
   - Events system with ticketing
   - Community forums
   - Direct messaging
   
Month 3: Marketplace & Commerce
   - Store builder for businesses
   - Product/service catalogs
   - Order management
   - Customer CRM

Month 4: Rewards & Engagement
   - Points system
   - Membership tiers (Consumer & Business)
   - Referral rewards
   - Gamification

Month 6: Complete Ecosystem
   - Everything from V2 vision
   - But actually working
   - Still under 50 files
   - Generating significant revenue
```

---

## 🚫 WHAT WE'RE NOT BUILDING (The Discipline)

### Not in V3:
- Complex animations
- AI features
- Social features
- Marketplace
- Events system
- Rewards program
- White-label system
- Multi-location support
- Advanced analytics
- Complex integrations

**These killed V2. We won't repeat that mistake.**

---

## 🛠️ TECHNICAL DECISIONS (Locked In)

### The Stack (No additions without discussion):
```yaml
Core:
  Framework: Next.js 14 (App Router)
  Language: TypeScript (strict mode)
  Database: Supabase (PostgreSQL)
  Auth: Supabase Auth
  Styling: Tailwind CSS
  
Essential Libraries (only these):
  tRPC: Type-safe API
  Zod: Validation
  React Hook Form: Forms
  Stripe: Payments
  
Deploy:
  Platform: Vercel
  Domain: TBD
  
No more. This is enough.
```

### File Structure (Enforced):
```
##v3/
├── src/
│   ├── app/                  (10 files max)
│   ├── components/           (15 files max)
│   ├── server/routers/       (8 files max)
│   ├── lib/                  (10 files max)
│   └── hooks/                (5 files max)
├── public/                   (minimal assets)
├── CLAUDE.md                 (this file)
├── goldilocks-check.sh       (daily health check)
└── [config files]

TOTAL: <50 files forever
```

---

## 📏 V3 DEVELOPMENT RULES (Non-Negotiable)

### The Goldilocks Rules:
1. **Max 50 files** - Add feature = remove something
2. **Max 200 lines per file** - Split if larger
3. **Zero 'any' types** - TypeScript strict mode
4. **Ship weekly** - Every Friday, no exceptions
5. **One feature at a time** - Complete before starting next

### The Daily Routine:
```bash
# Morning (before coding)
./goldilocks-check.sh
# If score < 60: Fix before adding features

# Evening (after coding)
./goldilocks-check.sh
# If files > 45: Consolidate tomorrow

# Friday (ship day)
npm run build && npm run deploy
# If fails: Remove feature, try again
```

---

## 🎯 IMPLEMENTATION PLAN (14 Days)

### Week 1: Core Product
```
Day 1-2: Setup & First Feature
- Next.js + Supabase setup
- Business list page
- Files: ~15

Day 3-4: Search & Profiles
- Search functionality
- Business profile pages
- Files: ~25

Day 5: Polish & Deploy
- Error handling
- Loading states
- Deploy to Vercel
- Files: ~30

MILESTONE: Working directory online
```

### Week 2: Monetization
```
Day 6-7: User Features
- Auth (sign up/login)
- Reviews
- Favorites
- Files: ~38

Day 8-9: Business Dashboard
- Claim business
- Edit information
- Basic analytics
- Files: ~44

Day 10-11: Payments
- Stripe integration
- Premium features
- Verification badges
- Files: ~48

Day 12: Final Polish
- Bug fixes
- Performance
- Files: ~45 (cleanup)

MILESTONE: Revenue-generating product
```

---

## 💡 WHEN STUCK (Decision Framework)

### Feature Decisions:
```
Should I add this feature?
├─ Will it help get first customer? → Yes, build it
├─ Will it add > 5 files? → No, skip it
├─ Will users pay for it? → Yes, build simple version
└─ Otherwise → No, not in V3
```

### Technical Decisions:
```
How should I build this?
├─ Can I reuse existing component? → Always yes
├─ Simplest solution that works? → Choose that
├─ Need new dependency? → Probably not
└─ Over 100 lines? → Split it
```

### Time Decisions:
```
How long should this take?
├─ Setup: 2 hours max
├─ Feature: 4 hours max
├─ Bug fix: 1 hour max
├─ Polish: 30 minutes max
└─ Taking longer? → Scope too big
```

---

## 🚀 SUCCESS METRICS (What Actually Matters)

### Week 1 Success:
- [ ] Deployed to production
- [ ] 10+ businesses listed
- [ ] Search works
- [ ] <35 files
- [ ] Goldilocks score >70

### Week 2 Success:
- [ ] Business can claim listing
- [ ] Payment integration works
- [ ] First paying customer
- [ ] <50 files
- [ ] Goldilocks score >80

### Month 1 Success:
- [ ] 10+ paying customers
- [ ] $500+ MRR
- [ ] Still <50 files
- [ ] Easy to maintain
- [ ] Shipping weekly

---

## 🔴 DANGER ZONES (Stop Immediately)

If you catch yourself:
- "While we're at it..." → STOP
- "We might need..." → STOP
- "Let's add..." → STOP
- "It would be nice..." → STOP
- Files > 50 → STOP
- Haven't deployed in 7 days → STOP

---

## 📝 THE V3 MANIFESTO

**We will:**
- Ship every Friday
- Keep it under 50 files
- Choose simple over clever
- Deploy incomplete but working
- Listen to users, not imagination

**We will NOT:**
- Add features "while we're at it"
- Build for hypothetical users
- Optimize prematurely
- Keep broken code
- Exceed 50 files

---

## 🎬 NEXT STEPS (Do This Now)

1. **Initialize Project** (30 minutes)
```bash
npx create-next-app@latest . --typescript --tailwind --app --src-dir
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
npm install @trpc/server @trpc/client @trpc/next
```

2. **Set Up Supabase** (30 minutes)
- Create project
- Set up auth
- Create businesses table

3. **Build First Feature** (2 hours)
- Business list page
- Real data from Supabase
- Deploy immediately

4. **Check Goldilocks** (5 minutes)
```bash
./goldilocks-check.sh
# Score > 60? Continue
# Score < 60? Fix first
```

---

## 🏆 THE PROMISE

If we follow this CLAUDE.md:
- V3 ships in 2 weeks ✅
- Under 50 files always ✅
- Generates revenue month 1 ✅
- Stays maintainable ✅
- We finally succeed ✅

**No more 688-file disasters.**
**No more analysis paralysis.**
**Just right. Goldilocks Zone.**

---

## 🐻 Remember: Stay in the Zone

Every decision, ask: "Is this Just Right?"
- Not too simple ❄️
- Not too complex 🔥
- Just right 🐻

**Let's build V3 the Goldilocks way.**