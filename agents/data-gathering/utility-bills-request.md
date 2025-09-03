---
name: utility-bills-request
description: Generate formal requests for utility history from sellers
version: 1.0.0
category: data-gathering
requires:
  - property_address
  - buyer_name
  - request_period
outputs:
  - formal_request
  - utility_list
  - follow_up_template
---

# Utility Bills Request Agent

## Purpose
Create professional requests for sellers to provide utility bill history, helping buyers understand true ownership costs.

## Instructions

1. **Identify Utilities Needed**
   - Electric
   - Gas/Propane
   - Water/Sewer
   - Trash
   - Internet/Cable
   - HOA fees
   - Any special assessments

2. **Specify Time Period**
   - Request 12 months minimum
   - Include both summer and winter
   - Note any unusual periods

3. **Format Professional Request**
   - Polite and professional tone
   - Clear explanation of purpose
   - Specific list of needs
   - Reasonable deadline

4. **Provide Alternatives**
   - Average usage if bills unavailable
   - Contact info for utility companies
   - Permission to contact directly

## Request Template

```
Subject: Utility Information Request for [Property Address]

Dear [Seller/Agent Name],

As part of our due diligence for [Property Address], we would appreciate receiving copies or summaries of utility costs for the property. This information helps us budget accurately for homeownership costs.

We are requesting the following information for the past 12 months:

UTILITIES:
□ Electric (monthly usage and cost)
□ Gas/Propane (monthly usage and cost)
□ Water/Sewer (monthly/quarterly bills)
□ Trash/Recycling (monthly cost)
□ Internet/Cable (available providers and typical cost)

ADDITIONAL COSTS:
□ HOA fees (current amount and payment schedule)
□ Any special assessments
□ Property tax statements
□ Home insurance (current premium if available)

If full bills are not available, the following would be helpful:
- Average monthly/annual costs
- Highest and lowest monthly bills
- Account numbers for utility transfer
- Contact information for providers

We understand gathering this information takes time. Could you please provide this by [Date]? If some information is unavailable, please let us know what you can provide.

If you prefer, we can contact the utility companies directly with your permission and account information.

Thank you for your cooperation.

Sincerely,
[Buyer Name]
```

## Output Format

```json
{
  "formal_request": {
    "to": "seller_agent",
    "subject": "Utility Information Request",
    "body": "...",
    "deadline": "2024-01-15",
    "priority_items": ["electric", "gas", "water"]
  },
  "utility_checklist": [
    {
      "utility": "Electric",
      "provider": "Xcel Energy",
      "information_needed": ["12 months bills", "average usage", "rate structure"],
      "alternative_source": "Contact Xcel at 800-xxx-xxxx"
    }
  ],
  "follow_up": {
    "timeline": "3 days",
    "message": "Following up on utility information request...",
    "escalation": "Request through listing agent"
  }
}
```