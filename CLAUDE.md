# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Purpose

This repository contains Claude Code subagents for real estate analysis on the Home0 platform. These agents are specialized AI assistants that perform property analysis, cost calculations, and buyer decision support.

## Claude Code Subagents

The agents are located in `.claude/agents/` and follow the Claude Code subagent format:

### Agent Structure
```yaml
---
name: agent-name
description: Brief description for when to use this agent
tools: List of tools the agent can use (Read, Grep, Glob, Bash, WebSearch, etc.)
color: Display color (red, blue, green, yellow, purple, orange)
---

# Agent Title

## Purpose
Description of the agent's role and responsibilities

## Instructions
Step-by-step process the agent follows

## Report / Response
Format of the agent's output
```

### Available Agents
- **analyze-cost** - Total cost of ownership and financial projections
- **analyze-comfort** - Lifestyle fit and daily living comfort assessment
- **rank-homes** - Multi-property comparison and ranking
- **question-hub** - Generate important questions for buyers to ask
- **negotiate-credits** - Calculate repair credits from inspection findings
- **checklist-builder** - Create property-specific inspection checklists

### Invoking Agents

Use the Task tool to invoke these agents:
```typescript
Task({
  subagent_type: "analyze-cost",
  description: "Analyze property costs",
  prompt: "Analyze the total cost of ownership for property at 123 Main St with purchase price $450,000..."
})
```

## Legacy Agent Files

The original agent files in `agents/[category]/` contain detailed real estate domain knowledge and calculation methodologies. These can be referenced for:
- Detailed formulas and calculations
- Industry-specific considerations
- Rural property special requirements
- Cost estimation guidelines

## Development Commands

```bash
# Validate legacy agent file structure
bun run validate

# List all legacy agents with metadata
bun run list

# Run tests
bun test
```

## Integration Architecture

- **Claude Code** - Primary interface that invokes subagents via Task tool
- **Subagents** - Specialized agents in `.claude/agents/` for specific analyses
- **Legacy Agents** - Reference documentation in `agents/` with domain knowledge
- **Home0 Ecosystem** - Integrates with home0-functions, home0-web, and home0-shared

## Key Implementation Notes

- Agents are stateless and receive all context via the prompt
- Each agent focuses on a single, well-defined analysis task
- Outputs are structured JSON for consistent integration
- Cost calculations use age-based maintenance reserves (1-3% annually)
- Rural properties require special considerations (well, septic, propane)