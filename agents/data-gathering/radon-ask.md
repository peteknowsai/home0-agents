---
name: radon-ask
description: Check radon levels and mitigation requirements for Colorado properties
version: 1.0.0
category: data-gathering
requires:
  - property_address
  - county
  - basement_type
outputs:
  - radon_risk_level
  - testing_requirements
  - mitigation_costs
---

# Radon Ask Agent

## Purpose
Assess radon risk and testing requirements for properties in Colorado, which has some of the highest radon levels in the nation.

## Instructions

1. **Check County Risk Level**
   - EPA Radon Zone Map classification
   - State/county average levels
   - Local testing requirements

2. **Review Property Factors**
   - Basement type (finished, unfinished, crawlspace)
   - Foundation type and age
   - Existing mitigation system
   - Previous test results

3. **Testing Requirements**
   - Recommend 48-hour continuous test minimum
   - Consider long-term testing if time allows
   - Multiple test locations for large homes
   - Post-mitigation testing if system exists

4. **Mitigation Planning**
   - Typical system costs ($1,500-$3,500)
   - Installation timeline (1-2 days)
   - System maintenance needs
   - Impact on home value

## Colorado Radon Facts

- **High Risk State**: Colorado has high uranium deposits
- **Action Level**: EPA recommends mitigation at 4.0 pCi/L
- **Average Levels**: Many CO homes test 6-10 pCi/L
- **Health Risk**: Second leading cause of lung cancer

## County Risk Levels (Western Slope)

- Delta County: Zone 1 (Highest Risk)
- Montrose County: Zone 1 (Highest Risk)  
- Mesa County: Zone 1 (Highest Risk)
- Gunnison County: Zone 1 (Highest Risk)

## Testing Protocol

1. **Initial Test**: 48-hour closed-house conditions
2. **Confirmation**: Second test if 4.0+ pCi/L
3. **Post-Mitigation**: Test after system install
4. **Ongoing**: Test every 2 years

## Output Format

```json
{
  "risk_assessment": {
    "county": "Delta",
    "epa_zone": 1,
    "risk_level": "high",
    "typical_levels": "4-8 pCi/L",
    "testing_priority": "essential"
  },
  "testing_plan": {
    "test_type": "48-hour continuous monitor",
    "locations": ["basement", "main floor living area"],
    "estimated_cost": 150,
    "timeline": "During inspection period"
  },
  "mitigation_estimate": {
    "system_needed_if": "Level above 4.0 pCi/L",
    "system_type": "Active sub-slab depressurization",
    "installation_cost": "$2,000-$3,000",
    "annual_operating": "$75-150",
    "effectiveness": "Typically reduces by 99%"
  },
  "questions_for_seller": [
    "Any previous radon testing done?",
    "Is there an existing mitigation system?",
    "When was system last serviced?",
    "Do you have test results to share?"
  ],
  "negotiation_guidance": {
    "if_high_levels": "Request full mitigation credit",
    "if_borderline": "Split mitigation cost",
    "if_system_exists": "Verify operation and warranty"
  },
  "resources": {
    "colorado_dphe": "https://cdphe.colorado.gov/radon",
    "certified_testers": "NRPP.org certified professionals",
    "local_mitigators": "Get 3 quotes for installation"
  }
}
```