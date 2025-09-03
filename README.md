# home0-agents

AI-powered analysis agents for the Home0 real estate platform. These Claude Code subagents provide specialized analysis and data gathering capabilities.

## Overview

This repository contains markdown-based subagents that can be invoked by Claude Code to perform specific real estate analysis tasks. Each agent has a focused responsibility and can be called independently.

## Agent Categories

### 📊 Analysis Agents
- **analyze-cost** - Calculate total ownership costs and financial projections
- **analyze-comfort** - Evaluate lifestyle fit and comfort factors
- **rank-homes** - Rank and compare multiple properties

### ❓ Question Generation
- **question-hub** - Generate relevant questions about properties
- **answer-qa** - Answer buyer questions with context

### 🔍 Data Gathering
- **utility-bills-request** - Request utility history from sellers
- **water-rights-check** - Verify water rights (important in Colorado)
- **radon-ask** - Check radon levels and mitigation
- **noise-night** - Assess noise levels at different times

### 💰 Negotiation
- **negotiate-credits** - Calculate repair credits to request
- **utils-estimate** - Estimate ongoing utility costs

### 📋 Inspection
- **checklist-builder** - Create custom inspection checklists

## Usage

These agents are designed to be used by Claude Code's subagent system. Each agent file contains:

1. **YAML Frontmatter** - Metadata and configuration
2. **Instructions** - Detailed guidance for the agent
3. **Context** - What information the agent needs
4. **Output Format** - Expected response structure

### Example Invocation

```typescript
// In Claude Code or edge functions
const result = await invokeAgent('analyze-cost', {
  zpid: '123456',
  price: 450000,
  propertyData: { ... }
});
```

## Agent Structure

Each agent follows this template:

```markdown
---
name: agent-name
description: Brief description of what this agent does
version: 1.0.0
category: analysis|questions|data-gathering|negotiation
requires:
  - property_data
  - buyer_profile
outputs:
  - structured_analysis
  - recommendations
---

# Agent Name

## Purpose
Detailed explanation of the agent's role

## Instructions
1. Step-by-step process
2. What to analyze
3. How to format output

## Context Required
- Property details
- Buyer preferences
- Market data

## Output Format
```json
{
  "analysis": {},
  "recommendations": [],
  "confidence": 0.95
}
```
```

## Categories Explained

### Analysis Agents
Perform deep analysis on properties including financial projections, lifestyle fit scoring, and comparative ranking.

### Question Generation
Generate intelligent questions that buyers should ask about properties, and provide researched answers.

### Data Gathering
Create formal requests for information from sellers, utilities, and local authorities.

### Negotiation
Help buyers negotiate effectively by calculating fair repair credits and understanding total costs.

### Inspection
Build comprehensive inspection checklists tailored to specific properties.

## Contributing

When adding new agents:

1. Follow the template structure
2. Place in appropriate category folder
3. Include comprehensive instructions
4. Test with sample data
5. Document expected inputs/outputs

## Integration

These agents integrate with:
- `home0-functions` - Supabase Edge Functions invoke agents
- `home0-web` - Frontend displays agent results
- `home0-shared` - Uses shared types and calculations

## License

MIT