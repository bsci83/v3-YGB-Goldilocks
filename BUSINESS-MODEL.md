# YourGreenBook Business Model
## Clear Pricing & Founder Strategy

---

## 💰 REVENUE MODEL

### 🛍️ For Consumers

#### Free Tier
- Browse directory
- Read reviews
- View business information
- Contact businesses

#### Premium Membership (Same features, different prices)
**🏆 Founder Promotion: $5/year** (Limited time)
- Save favorites
- Priority support
- Exclusive deals & discounts
- **Founder badge on profile** (permanent)
- Access to special events

**Standard Price: $20/year** (After promotion ends)
- Same features as Founder
- No founder badge
- Regular member benefits

```typescript
// Implementation
interface ConsumerMembership {
  type: 'free' | 'premium';
  price: number; // 5 or 20
  isFounder: boolean;
  founderBadge: boolean;
  features: string[];
}
```

---

### 🏢 For Businesses

#### Free Tier
- Basic directory listing
- Can claim existing listing (from scrapes)
- Can create own listing
- Respond to reviews
- Basic contact info

#### Professional Membership (All same features, tiered pricing)

**🏆 Founder Slots (First Year Only):**
```
Tier 1: $50/month  - 200 slots available
Tier 2: $75/month  - 200 slots available  
Tier 3: $100/month - 200 slots available
Total: 600 founder businesses max
```

**After First Year:** All founders pay standard $150/month

**Standard Price: $150/month** (Non-founders from day 1)

**All Professional Members Get:**
- Full business dashboard
- Advanced analytics
- Priority listing placement
- Store builder (drag & drop)
- Product/service catalog
- Order management
- Customer CRM
- Email marketing tools
- Event creation & management
- Direct messaging with customers
- Verified badge
- SEO optimization tools
- Social media integration
- **Founders get special badge** (permanent)

```typescript
// Implementation
interface BusinessMembership {
  type: 'free' | 'professional';
  monthlyPrice: 50 | 75 | 100 | 150;
  isFounder: boolean;
  founderTier?: 1 | 2 | 3;
  founderExpiryDate?: Date; // When they move to $150
  features: string[];
}
```

---

## 📊 FOUNDER SLOT TRACKING

### Dashboard Display:
```
🏆 FOUNDER SLOTS AVAILABLE

Tier 1 ($50/mo):  [████████░░] 142/200 remaining
Tier 2 ($75/mo):  [██████░░░░] 89/200 remaining
Tier 3 ($100/mo): [███████░░░] 167/200 remaining

⏰ Founder pricing ends: When slot fills or Dec 31, 2025
```

### Database Schema:
```sql
-- Track founder slots
CREATE TABLE founder_slots (
  tier INTEGER PRIMARY KEY CHECK (tier IN (1, 2, 3)),
  price INTEGER NOT NULL,
  total_slots INTEGER DEFAULT 200,
  claimed_slots INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Business subscriptions
CREATE TABLE business_subscriptions (
  id UUID PRIMARY KEY,
  business_id UUID REFERENCES businesses(id),
  type VARCHAR(20) CHECK (type IN ('free', 'professional')),
  monthly_price INTEGER,
  is_founder BOOLEAN DEFAULT false,
  founder_tier INTEGER REFERENCES founder_slots(tier),
  founder_end_date DATE, -- When they go to $150
  stripe_subscription_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 💳 PAYMENT FLOW

### Consumer Signup:
```
1. Choose membership
   ├─ See founder price ($5) if available
   └─ Otherwise standard ($20)
2. Enter payment (Stripe)
3. Get instant access
4. Founder badge (if applicable)
```

### Business Signup:
```
1. Claim/Create listing (free)
2. Upgrade prompt shows:
   ├─ Founder slots available?
   │   ├─ Yes: Show $50/$75/$100 options
   │   └─ No: Show $150 standard
3. Select tier (if founder slots available)
4. Enter payment (Stripe recurring)
5. Activate all features immediately
6. Founder badge + pricing locked for 1 year
```

---

## 📈 REVENUE PROJECTIONS

### Month 1:
```
Consumers:
- 100 founders @ $5 = $500

Businesses:
- 10 @ $50 = $500
- 5 @ $75 = $375
- 2 @ $100 = $200

Total MRR: $1,575
```

### Month 3:
```
Consumers:
- 500 founders @ $5 = $2,500 (one-time annual)

Businesses:
- 50 @ $50 = $2,500
- 30 @ $75 = $2,250
- 20 @ $100 = $2,000

Total MRR: $6,750
```

### Month 6:
```
Consumers:
- 1,000 founders @ $5 = $5,000 (annual collected)
- 200 standard @ $20 = $4,000 (annual collected)

Businesses:
- 150 @ $50 = $7,500
- 100 @ $75 = $7,500
- 80 @ $100 = $8,000
- 20 @ $150 = $3,000 (non-founders)

Total MRR: $26,000
```

### Year 2 (Founders move to standard):
```
Businesses:
- All 600 founders @ $150 = $90,000
- 400 new @ $150 = $60,000

Total MRR: $150,000+
```

---

## 🎯 IMPLEMENTATION PRIORITY

### Week 1:
- Basic free listings ✅
- Consumer browsing ✅

### Week 2:
- Stripe integration
- Business professional tier ($50/$75/$100)
- Founder slot tracking

### Month 2:
- Consumer premium ($5 founder)
- Full dashboard features

### Month 3:
- Store builder activated
- CRM features live

---

## 🏆 FOUNDER BENEFITS SUMMARY

### Consumer Founders ($5/year):
- 75% discount forever on first year
- Permanent founder badge
- Early access to features
- Special recognition

### Business Founders ($50-100/month first year):
- 67-33% discount for first year
- Permanent founder badge
- Priority support
- Early access to features
- Special recognition
- Community leadership opportunities

---

## 💡 MARKETING ANGLES

### Urgency Creators:
- "Only 142 founder slots left at $50/month!"
- "Founder pricing ends Dec 31 or when slots fill"
- "Lock in 67% discount for your first year"

### Value Props:
- "$150/month value for just $50"
- "Be one of the first 600 businesses"
- "Founder badge forever"

### Social Proof:
- Show founder badges prominently
- "Join 127 founding businesses"
- Success stories from early adopters

---

This model creates urgency, rewards early adopters, and builds a strong initial revenue base while keeping it simple to implement!