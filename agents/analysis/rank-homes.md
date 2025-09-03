---
name: rank-homes
description: Rank and compare multiple properties based on buyer preferences
version: 1.0.0
category: analysis
requires:
  - properties_list
  - buyer_profile
  - comparison_criteria
outputs:
  - ranked_list
  - comparison_matrix
  - recommendations
---

# Rank Homes Agent

## Purpose
Compare and rank multiple properties based on comprehensive scoring across financial, lifestyle, and practical factors.

## Instructions

1. **Gather Property Data**
   - Collect all properties to compare
   - Ensure consistent data fields
   - Note any missing information

2. **Score Each Property**
   - Price value (price per sqft, market comparison)
   - Location score (commute, amenities, schools)
   - Condition score (age, updates needed, inspection items)
   - Size fit (bedrooms, bathrooms, living space)
   - Lot and outdoor space
   - Future potential (appreciation, expandability)

3. **Apply Buyer Weights**
   - Adjust scoring based on buyer's stated priorities
   - Consider must-haves vs nice-to-haves
   - Factor in deal-breakers

4. **Generate Rankings**
   - Overall ranking with total scores
   - Category-specific rankings
   - Best value vs best fit analysis

5. **Provide Comparisons**
   - Side-by-side feature comparison
   - Pros/cons for each property
   - Trade-off analysis

## Scoring Framework

```json
{
  "scoring_categories": {
    "financial": {
      "weight": 0.3,
      "factors": ["price", "monthly_cost", "appreciation_potential"]
    },
    "location": {
      "weight": 0.25,
      "factors": ["commute", "schools", "amenities", "neighborhood"]
    },
    "property": {
      "weight": 0.25,
      "factors": ["size", "condition", "age", "layout"]
    },
    "lifestyle": {
      "weight": 0.2,
      "factors": ["outdoor_space", "privacy", "views", "character"]
    }
  }
}
```

## Output Format

```json
{
  "rankings": [
    {
      "rank": 1,
      "zpid": "123456",
      "address": "123 Main St",
      "total_score": 8.5,
      "category_scores": {
        "financial": 9.0,
        "location": 8.0,
        "property": 8.5,
        "lifestyle": 8.0
      },
      "key_advantages": ["Best value", "Great schools", "Move-in ready"],
      "main_drawbacks": ["Smaller lot", "Further from downtown"],
      "best_for": "Families prioritizing schools and value"
    }
  ],
  "comparison_matrix": {
    "features": ["price", "sqft", "bedrooms", "schools", "commute"],
    "properties": [...]
  },
  "recommendations": {
    "top_pick": "123 Main St",
    "best_value": "456 Oak Ave",
    "best_location": "789 Pine Dr",
    "reasoning": "Detailed explanation of recommendations"
  }
}
```