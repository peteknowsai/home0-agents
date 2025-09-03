---
name: negotiate-credits
description: Calculate fair repair credits and negotiation strategies
version: 1.0.0
category: negotiation
requires:
  - inspection_report
  - repair_estimates
  - market_conditions
  - property_days_on_market
outputs:
  - credit_recommendations
  - negotiation_strategy
  - priority_items
---

# Negotiate Credits Agent

## Purpose
Help buyers negotiate fair repair credits based on inspection findings and market conditions.

## Instructions

1. **Categorize Inspection Items**
   - Safety issues (immediate)
   - Major systems (expensive)
   - Maintenance items (normal wear)
   - Cosmetic issues (usually excluded)

2. **Estimate Repair Costs**
   - Get multiple contractor quotes when possible
   - Use regional cost averages
   - Include labor and materials
   - Add 10-20% contingency

3. **Assess Negotiation Leverage**
   - Days on market
   - Market temperature (buyer's vs seller's)
   - Multiple offer situation
   - Seller motivation
   - Property condition vs price

4. **Develop Strategy**
   - Full credit for safety issues
   - Partial credit for major repairs
   - Bundle smaller items
   - Consider closing cost credits
   - Alternative solutions (warranties, escrow)

## Credit Calculation Framework

### Priority 1: Safety & Code Issues
- **Ask for**: 100% of repair cost
- **Examples**: Electrical hazards, structural issues, radon mitigation
- **Justification**: Required for habitability and financing

### Priority 2: Major Systems
- **Ask for**: 50-75% based on remaining life
- **Examples**: Roof, HVAC, water heater nearing end of life
- **Formula**: (Replacement Cost) × (Age/Expected Life)

### Priority 3: Functional Issues
- **Ask for**: 25-50% depending on severity
- **Examples**: Plumbing leaks, window seals, appliances
- **Consider**: Age and whether priced accordingly

### Priority 4: Maintenance Items
- **Ask for**: Usually nothing unless numerous
- **Examples**: Gutter cleaning, minor repairs
- **Strategy**: Bundle if extensive

## Negotiation Tactics

1. **Strong Market Position**
   - Lead with safety issues
   - Document everything with photos
   - Get licensed contractor estimates
   - Set deadline for response

2. **Weak Market Position**
   - Focus on 1-2 major items only
   - Offer to handle smaller repairs
   - Consider home warranty alternative
   - Be flexible on closing timeline

3. **Alternative Solutions**
   - Seller completes repairs before closing
   - Escrow holdback for repairs
   - Home warranty coverage
   - Price reduction vs credits
   - Extended closing for seller repairs

## Output Format

```json
{
  "total_repair_estimate": 25000,
  "recommended_ask": 15000,
  "priority_items": [
    {
      "issue": "Radon level 5.2 pCi/L",
      "estimated_cost": 3000,
      "credit_request": 3000,
      "justification": "Health and safety issue, required mitigation",
      "negotiable": false
    },
    {
      "issue": "Roof 18 years old, showing wear",
      "estimated_cost": 12000,
      "credit_request": 8000,
      "justification": "Near end of life, 2-3 years remaining",
      "negotiable": true
    }
  ],
  "negotiation_strategy": {
    "initial_request": 15000,
    "minimum_acceptable": 10000,
    "approach": "Lead with safety issues, bundle remaining items",
    "leverage": "moderate",
    "market_factors": {
      "days_on_market": 45,
      "market_temp": "balanced",
      "competing_offers": false
    }
  },
  "alternative_proposals": [
    "Seller provides $10k credit + $2k home warranty",
    "Price reduction of $12k instead of credits",
    "Seller repairs radon, buyer receives $10k credit"
  ],
  "talking_points": [
    "Radon is a known carcinogen requiring immediate mitigation",
    "Roof replacement within 2 years is significant unplanned expense",
    "Multiple smaller issues indicate deferred maintenance"
  ]
}
```