# YourGreenBook V3 - The Practical Rebuild
## Learning from V1 & V2 to Build It Right

### 🎯 Mission
Build a working Black business directory that can generate revenue in 2 weeks

### 📊 The Numbers That Matter

**V2 Problems:**
- 688 files ❌
- 200,000 lines ❌  
- Doesn't deploy ❌
- Too complex to fix ❌

**V3 Targets:**
- <50 files ✅
- <5,000 lines ✅
- Deploys daily ✅
- Simple to maintain ✅

### 🏗️ Week 1: Core MVP (Ship Friday)

#### Day 1-2: Foundation
```
□ Next.js app with TypeScript
□ Supabase connection (auth + database)
□ Basic routing structure
□ Tailwind CSS setup
Files: ~10, Lines: ~500
```

#### Day 3-4: Business Directory
```
□ Business list page (with real data)
□ Business card component (reusable)
□ Search functionality
□ Category filter
Files: +5, Lines: +500
```

#### Day 5: Business Profiles & Deploy
```
□ Individual business pages
□ Contact information
□ Hours display
□ Deploy to Vercel
Files: +3, Lines: +300
```

**End of Week 1: 18 files, ~1,300 lines, DEPLOYED**

### 🚀 Week 2: Value Features (Ship Daily)

#### Day 6-7: Reviews
```
□ Add review form
□ Display reviews
□ Rating system
□ Deploy
Files: +4, Lines: +400
```

#### Day 8-9: User Features
```
□ Save favorites
□ User profile
□ Business claiming
□ Deploy
Files: +5, Lines: +500
```

#### Day 10: Search & Discovery
```
□ Advanced search
□ Location filter
□ Sort options
□ Deploy
Files: +3, Lines: +300
```

#### Day 11-12: Business Tools
```
□ Business dashboard
□ Edit business info
□ View analytics
□ Deploy
Files: +5, Lines: +500
```

**End of Week 2: 35 files, ~3,000 lines, FULLY FUNCTIONAL**

### 🎨 Component Architecture (Keep It Simple)

```typescript
// ONE Card Component (not 30)
components/
  Card.tsx         // Handles all card types
  Form.tsx         // Handles all forms
  Modal.tsx        // Handles all modals
  Table.tsx        // Handles all tables
  Button.tsx       // Consistent buttons

// Smart Reuse Example
<Card 
  type="business"
  data={business}
  onClick={handleClick}
/>

<Card 
  type="review"
  data={review}
  compact={true}
/>
```

### 📁 File Structure (Enforced)

```
##v3/
├── src/
│   ├── app/                    # Pages only (thin)
│   │   ├── page.tsx           # Home
│   │   ├── businesses/        
│   │   │   ├── page.tsx       # List
│   │   │   └── [id]/page.tsx  # Profile
│   │   └── dashboard/         
│   │       └── page.tsx       # Business dashboard
│   │
│   ├── components/            # Max 10 files
│   │   ├── Card.tsx          
│   │   ├── Form.tsx          
│   │   ├── SearchBar.tsx     
│   │   └── Navigation.tsx    
│   │
│   ├── lib/                   # Business logic
│   │   ├── db.ts             # Database
│   │   ├── utils.ts          # Helpers
│   │   └── constants.ts      # Config
│   │
│   └── server/               
│       └── routers/          # tRPC
│           ├── business.ts   
│           └── review.ts     

MAX: 35-40 files
```

### ✅ Daily Checklist

**Every Morning:**
```bash
□ Run: file-count.sh (must be <50)
□ Run: npm run type-check (must pass)
□ Check: Any 'any' types? (must be 0)
```

**Before Adding Features:**
```
□ Can I reuse existing components?
□ Will this add <100 lines?
□ Will this add <3 files?
□ Can I explain it in one sentence?
```

**Every Evening:**
```bash
□ Run: npm run build (must pass)
□ Commit working code
□ If blocked >1hr, simplify approach
```

### 🚦 Decision Framework

**Add the feature if:**
- Users asked for it ✅
- Adds clear value ✅
- Can build in <2 hours ✅
- Reuses existing code ✅

**Skip the feature if:**
- "Nice to have" ❌
- Needs new patterns ❌
- Adds >5 files ❌
- "We might need it later" ❌

### 💰 Monetization Focus

**Week 1 Priority:**
- Get businesses listed
- Make them discoverable
- Enable contact

**Week 2 Priority:**
- Business claim/verify ($)
- Featured listings ($)
- Analytics for businesses ($)

**Not Priority:**
- Complex animations
- Multiple themes
- Advanced AI features
- Social features

### 🛠️ Tech Stack (Locked)

```yaml
Core:
  - Next.js 14 (App Router)
  - TypeScript (strict mode)
  - Supabase (auth + database)
  - Tailwind CSS (styling)

Utilities:
  - tRPC (type-safe API)
  - Zod (validation)
  - React Hook Form (forms)

Deploy:
  - Vercel (hosting)
  - GitHub (version control)

NO ADDITIONS WITHOUT DISCUSSION
```

### 📏 Hard Rules

1. **No file over 200 lines**
   - Split if larger
   
2. **No 'any' types**
   - Use proper types or 'unknown'
   
3. **No mock data**
   - Always use real database
   
4. **No duplicate components**
   - Extend existing ones
   
5. **No feature without deploy**
   - Must deploy within 24 hours

### 🎯 Success Metrics

**Week 1 Success:**
- [ ] 5+ businesses listed
- [ ] Search works
- [ ] Deployed to production
- [ ] <20 files

**Week 2 Success:**
- [ ] Reviews working
- [ ] Business dashboard
- [ ] 50+ businesses
- [ ] <40 files
- [ ] First paying customer

### 🔄 Recovery Protocol

**If behind schedule:**
1. Cut features, not quality
2. Simplify remaining features
3. Focus on core value

**If too many files:**
1. Combine similar components
2. Extract shared logic
3. Delete unused code

**If build breaks:**
1. Fix within 1 hour
2. Or revert to last working
3. Never leave broken overnight

### 📝 The Contract

**We agree to:**
- Build less but better
- Deploy incomplete but working
- Choose simple over clever
- Measure progress by deploys, not features

**We will NOT:**
- Add features "while we're at it"
- Build for hypothetical users
- Optimize prematurely
- Keep broken code

### 🚀 Let's Start

Ready to build V3 the right way? 

First command:
```bash
cd "##v3"
npx create-next-app@latest . --typescript --tailwind --app --src-dir
```

Then we build ONE feature at a time, deploying as we go.