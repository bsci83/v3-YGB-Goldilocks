# Pricing Implementation Guide
## Technical Implementation of Founder Pricing Model

### 🎯 Quick Reference

```typescript
// Consumer Pricing
const CONSUMER_PRICING = {
  free: 0,
  founder: 5,    // $5/year (limited time)
  standard: 20   // $20/year (regular price)
};

// Business Pricing (monthly)
const BUSINESS_PRICING = {
  free: 0,
  founder: {
    tier1: { price: 50, slots: 200 },
    tier2: { price: 75, slots: 200 },
    tier3: { price: 100, slots: 200 }
  },
  standard: 150  // After year 1 or non-founders
};
```

---

## 🏗️ Database Implementation

### 1. Founder Slots Table
```sql
-- Track available founder slots
CREATE TABLE founder_slots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type VARCHAR(20) CHECK (type IN ('consumer', 'business')),
  tier INTEGER, -- 1, 2, or 3 for business
  price DECIMAL(10,2) NOT NULL,
  total_slots INTEGER NOT NULL,
  claimed_slots INTEGER DEFAULT 0,
  available_slots INTEGER GENERATED ALWAYS AS (total_slots - claimed_slots) STORED,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Initial data
INSERT INTO founder_slots (type, tier, price, total_slots) VALUES
('consumer', NULL, 5.00, 1000),     -- 1000 consumer founder slots
('business', 1, 50.00, 200),        -- 200 slots at $50
('business', 2, 75.00, 200),        -- 200 slots at $75
('business', 3, 100.00, 200);       -- 200 slots at $100
```

### 2. Update User/Business Tables
```sql
-- Add to users table
ALTER TABLE users ADD COLUMN IF NOT EXISTS
  is_founder BOOLEAN DEFAULT false,
  founder_tier VARCHAR(20),
  founder_expires_at DATE,
  subscription_status VARCHAR(20) DEFAULT 'free';

-- Add to businesses table  
ALTER TABLE businesses ADD COLUMN IF NOT EXISTS
  is_founder BOOLEAN DEFAULT false,
  founder_tier INTEGER,
  founder_expires_at DATE,
  subscription_tier VARCHAR(20) DEFAULT 'free',
  monthly_price DECIMAL(10,2);
```

---

## 🎨 UI Components

### 1. Founder Slot Display
```tsx
// components/FounderSlots.tsx
export function FounderSlots() {
  const { data: slots } = api.billing.getFounderSlots.useQuery();
  
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold">🏆 Founder Slots Available</h3>
      
      {slots?.business.map((tier) => (
        <div key={tier.tier} className="bg-gray-50 p-4 rounded-lg">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">
              Tier {tier.tier}: ${tier.price}/mo
            </span>
            <span className="text-sm text-gray-600">
              {tier.available}/{tier.total} remaining
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all"
              style={{ 
                width: `${(tier.claimed / tier.total) * 100}%` 
              }}
            />
          </div>
          
          {tier.available < 50 && (
            <p className="text-amber-600 text-sm mt-2">
              ⚠️ Only {tier.available} slots left!
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
```

### 2. Pricing Card Component
```tsx
// components/PricingCard.tsx
interface PricingCardProps {
  type: 'consumer' | 'business';
  tier?: number;
  isFounder: boolean;
}

export function PricingCard({ type, tier, isFounder }: PricingCardProps) {
  const price = isFounder 
    ? (type === 'consumer' ? 5 : [50, 75, 100][tier! - 1])
    : (type === 'consumer' ? 20 : 150);
    
  return (
    <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-green-500 transition-colors">
      {isFounder && (
        <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
          🏆 Founder Pricing
        </div>
      )}
      
      <h3 className="text-2xl font-bold mb-2">
        {type === 'consumer' ? 'Premium Member' : 'Professional'}
      </h3>
      
      <div className="mb-4">
        <span className="text-4xl font-bold">${price}</span>
        <span className="text-gray-600">/{type === 'consumer' ? 'year' : 'month'}</span>
      </div>
      
      {isFounder && type === 'business' && (
        <p className="text-sm text-gray-600 mb-4">
          Then ${150}/mo after first year
        </p>
      )}
      
      <ul className="space-y-2 mb-6">
        {/* Feature list */}
      </ul>
      
      <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors">
        {isFounder ? 'Claim Founder Spot' : 'Get Started'}
      </button>
    </div>
  );
}
```

### 3. Founder Badge
```tsx
// components/FounderBadge.tsx
export function FounderBadge({ type }: { type: 'consumer' | 'business' }) {
  return (
    <div className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-xs font-bold rounded-full">
      <span className="mr-1">🏆</span>
      <span>Founder</span>
    </div>
  );
}
```

---

## 🔧 tRPC Implementation

### Billing Router
```typescript
// server/api/routers/billing.ts
export const billingRouter = createTRPCRouter({
  // Get available founder slots
  getFounderSlots: publicProcedure.query(async ({ ctx }) => {
    const slots = await ctx.db.founderSlots.findMany({
      select: {
        type: true,
        tier: true,
        price: true,
        totalSlots: true,
        claimedSlots: true,
        availableSlots: true,
      },
    });
    
    return {
      consumer: slots.filter(s => s.type === 'consumer'),
      business: slots.filter(s => s.type === 'business'),
    };
  }),
  
  // Claim founder slot
  claimFounderSlot: protectedProcedure
    .input(z.object({
      type: z.enum(['consumer', 'business']),
      tier: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // Check availability
      const slot = await ctx.db.founderSlots.findFirst({
        where: {
          type: input.type,
          tier: input.tier,
          availableSlots: { gt: 0 },
        },
      });
      
      if (!slot) {
        throw new Error('No founder slots available');
      }
      
      // Claim slot (atomic operation)
      await ctx.db.$transaction([
        // Increment claimed slots
        ctx.db.founderSlots.update({
          where: { id: slot.id },
          data: { claimedSlots: { increment: 1 } },
        }),
        
        // Update user/business
        input.type === 'consumer'
          ? ctx.db.user.update({
              where: { id: ctx.session.user.id },
              data: {
                isFounder: true,
                founderTier: 'consumer',
                founderExpiresAt: null, // Never expires for consumers
              },
            })
          : ctx.db.business.update({
              where: { id: ctx.session.user.businessId },
              data: {
                isFounder: true,
                founderTier: input.tier,
                founderExpiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
                monthlyPrice: slot.price,
              },
            }),
      ]);
      
      return { success: true, price: slot.price };
    }),
});
```

---

## 💳 Stripe Integration

### Subscription Creation
```typescript
// lib/stripe.ts
export async function createFounderSubscription(
  customerId: string,
  type: 'consumer' | 'business',
  tier?: number
) {
  const prices = {
    consumer_founder: 'price_consumer_founder_5',
    business_founder_50: 'price_business_founder_50',
    business_founder_75: 'price_business_founder_75',
    business_founder_100: 'price_business_founder_100',
  };
  
  const priceId = type === 'consumer' 
    ? prices.consumer_founder
    : prices[`business_founder_${[50, 75, 100][tier! - 1]}`];
  
  const subscription = await stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: priceId }],
    metadata: {
      type,
      isFounder: 'true',
      founderTier: tier?.toString() || 'consumer',
    },
    // For business: Set to increase to $150 after 12 months
    ...(type === 'business' && {
      phases: [
        {
          items: [{ price: priceId }],
          iterations: 12, // 12 months at founder price
        },
        {
          items: [{ price: 'price_business_standard_150' }],
        },
      ],
    }),
  });
  
  return subscription;
}
```

---

## 🎯 Implementation Timeline

### Day 1: Database Setup
- Create founder_slots table
- Update user/business schemas
- Add founder tracking

### Day 2: UI Components  
- Founder slots display
- Pricing cards
- Founder badges

### Day 3: Payment Flow
- Stripe product setup
- Subscription creation
- Webhook handling

### Day 4: Testing
- Test slot claiming
- Test payment flow
- Test founder benefits

### Day 5: Launch
- Deploy to production
- Monitor slot uptake
- Track conversion rates

---

This implementation keeps the founder pricing model simple, trackable, and creates the urgency needed to drive early adoption!