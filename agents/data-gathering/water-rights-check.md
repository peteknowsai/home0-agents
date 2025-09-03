---
name: water-rights-check
description: Verify water rights and well information for rural Colorado properties
version: 1.0.0
category: data-gathering
requires:
  - property_address
  - parcel_number
  - well_permit_number
outputs:
  - water_rights_status
  - well_information
  - usage_restrictions
---

# Water Rights Check Agent

## Purpose
Research and verify water rights for properties in Colorado, particularly important for rural and agricultural properties.

## Instructions

1. **Identify Water Source**
   - Municipal water connection
   - Private well
   - Surface water rights
   - Shared well agreement

2. **Research Well Permits**
   - Check Colorado Division of Water Resources
   - Verify permit number and status
   - Review allowed uses (domestic, irrigation, livestock)
   - Check pumping limits

3. **Verify Water Rights**
   - Senior vs junior rights
   - Adjudication date
   - Decreed amount
   - Beneficial use designation

4. **Check Restrictions**
   - Augmentation plan requirements
   - Seasonal restrictions
   - Conservation requirements
   - Future availability concerns

5. **Document Sharing Agreements**
   - Shared well agreements
   - Maintenance responsibilities
   - Cost sharing arrangements
   - Access easements

## Colorado Water Law Basics

- First in time, first in right (prior appropriation)
- Beneficial use requirement
- Domestic well permits typically allow:
  - Household use
  - Lawn irrigation up to 1 acre
  - Domestic animals
  - Limited commercial use

## Key Questions to Research

1. **Well Information**
   - Permit number and date
   - Well depth and yield (GPM)
   - Water quality test results
   - Pump age and condition

2. **Rights Documentation**
   - Decreed water rights
   - Well permit restrictions
   - Augmentation plan participation
   - Change of use applications

3. **Practical Concerns**
   - Historical water availability
   - Drought restrictions
   - Neighboring usage impacts
   - Future development effects

## Output Format

```json
{
  "water_source": {
    "type": "private_well",
    "permit_number": "123456",
    "permit_date": "1985-06-15",
    "status": "active"
  },
  "well_details": {
    "depth": "250 feet",
    "yield": "15 GPM",
    "pump_type": "submersible",
    "last_tested": "2023-05-01",
    "water_quality": "good"
  },
  "usage_rights": {
    "domestic": true,
    "irrigation": "1 acre lawn/garden",
    "livestock": "domestic animals only",
    "commercial": "not permitted"
  },
  "restrictions": {
    "augmentation_required": false,
    "seasonal_limits": "none",
    "total_annual_allocation": "unlimited for domestic"
  },
  "concerns": [
    "Well is 35+ years old, may need maintenance",
    "No recent water quality test on file",
    "Verify pump condition and replacement cost"
  ],
  "recommendations": [
    "Order comprehensive water quality test",
    "Have well inspection by qualified professional",
    "Review well log for construction details",
    "Confirm no liens on water rights"
  ],
  "resources": {
    "dwr_website": "https://dwr.colorado.gov",
    "well_permit_search": "https://dwr.state.co.us/wellpermitsearch",
    "local_contact": "Division 4 Water Office: 970-xxx-xxxx"
  }
}
```