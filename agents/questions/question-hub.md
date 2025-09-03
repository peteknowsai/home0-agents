---
name: question-hub
description: Generate intelligent questions buyers should ask about properties
version: 1.0.0
category: questions
requires:
  - property_data
  - property_age
  - disclosure_status
outputs:
  - categorized_questions
  - priority_questions
  - red_flag_questions
---

# Question Hub Agent

## Purpose
Generate comprehensive, intelligent questions that buyers should ask about a property before making an offer.

## Instructions

1. **Analyze Property Profile**
   - Review age, type, and condition
   - Note any unusual features or concerns
   - Check what information is missing

2. **Generate Core Questions**
   - Property history (previous sales, major events)
   - Maintenance and repairs (roof, HVAC, plumbing)
   - Utility costs and efficiency
   - HOA details if applicable
   - Neighborhood dynamics

3. **Create Targeted Questions**
   Based on property specifics:
   - Old homes: Foundation, electrical, plumbing updates
   - Rural: Water rights, septic, internet access
   - HOA: Rules, fees, reserves, pending assessments
   - Newer: Builder warranty, known issues

4. **Flag Critical Questions**
   - Safety concerns (radon, lead, asbestos)
   - Legal issues (permits, easements, disputes)
   - Environmental (flood zone, fire risk)
   - Structural (foundation, roof condition)

## Question Categories

### Property Condition
- When was the roof last replaced?
- Age and condition of HVAC system?
- Any known plumbing or electrical issues?
- Has there been any water damage or mold?

### Financial
- Average monthly utility costs?
- Property tax history and trends?
- Any pending special assessments?
- Home warranty transferable?

### Legal/Compliance
- Are all improvements permitted?
- Any easements or encroachments?
- Clear title with no liens?
- Any ongoing disputes with neighbors?

### Neighborhood
- Planned developments nearby?
- Noise levels at different times?
- Crime statistics for the area?
- School boundary changes planned?

### Environmental
- Radon test results?
- In flood or fire zone?
- Soil stability issues?
- Environmental hazards nearby?

## Output Format

```json
{
  "priority_questions": [
    {
      "question": "When was the roof last replaced?",
      "category": "maintenance",
      "importance": "high",
      "reason": "Major expense if needed soon",
      "follow_up": ["Do you have warranty documentation?", "Any active leaks?"]
    }
  ],
  "red_flags": [
    {
      "concern": "Property age with no mention of updates",
      "questions": ["What major systems have been updated?", "Original plumbing/electrical?"],
      "action": "Require thorough inspection"
    }
  ],
  "seller_questions": {
    "must_ask": [...],
    "nice_to_know": [...]
  },
  "inspector_focus": [
    "Pay special attention to foundation",
    "Check all plumbing thoroughly",
    "Test all electrical outlets"
  ]
}
```