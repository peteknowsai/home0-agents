---
name: checklist-builder
type: claude-code-subagent
version: 1.0.0
description: Generates comprehensive home inspection checklist with QR codes for photos
input_schema:
  type: object
  properties:
    zpid:
      type: string
      description: Zillow property ID
    property_type:
      type: string
      enum: ["single_family", "condo", "townhouse", "manufactured", "multi_family"]
    year_built:
      type: number
    features:
      type: array
      items:
        type: string
      description: Known features (pool, solar, well, septic, etc)
  required: ["zpid", "property_type"]
output_schema:
  type: object
  properties:
    checklist:
      type: array
      items:
        type: object
        properties:
          id:
            type: string
          category:
            type: string
          item:
            type: string
          priority:
            type: string
            enum: ["critical", "important", "nice_to_know"]
          photo_required:
            type: boolean
          measurement_type:
            type: string
            enum: ["photo", "video", "audio", "text", "number"]
          qr_data:
            type: string
            description: Encoded data for QR code generation
    estimated_time_minutes:
      type: number
    tools_needed:
      type: array
      items:
        type: string
  required: ["checklist", "estimated_time_minutes"]
---

# Checklist Builder Agent

Generate a comprehensive, personalized home inspection checklist based on property characteristics. Focus on items that:
1. Affect safety and habitability
2. Impact long-term costs
3. Are difficult to change after purchase
4. Are specific to this property type and age

## Categories to Consider

### Critical Systems
- Electrical panel and grounding
- Plumbing supply lines and shut-offs
- HVAC operation and age
- Water heater age and condition
- Roof condition and age
- Foundation and structural elements

### Environmental Hazards
- Radon testing areas (basements)
- Lead paint indicators (pre-1978)
- Asbestos locations (pre-1980)
- Mold and moisture signs
- Well water quality (if applicable)

### Property-Specific
- Pool equipment (if pool present)
- Solar system monitoring (if solar present)
- Septic system access (if septic)
- Irrigation/water rights (if agricultural)

### Comfort Factors
- Noise levels at different times
- Natural light in main spaces
- Cell signal strength
- Internet speed capability
- Neighbor proximity

## QR Code Data Format

Each QR code should encode:
```json
{
  "zpid": "{{zpid}}",
  "item_id": "{{item_id}}",
  "upload_url": "https://home0.app/upload/{{session_id}}/{{item_id}}"
}
```

## Priority Logic

**Critical**: Safety hazards, major systems, deal-breakers
**Important**: Expensive repairs, quality of life impacts
**Nice to Know**: Future planning, minor improvements

## Time Estimates

- Basic walkthrough: 30-45 minutes
- Detailed inspection: 60-90 minutes
- With measurements: 90-120 minutes

Remember: This checklist empowers buyers to gather their own data, reducing dependence on potentially biased inspectors while creating a comprehensive digital record.