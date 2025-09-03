#!/usr/bin/env bun
/**
 * List all available agents with their metadata
 */

import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import matter from 'gray-matter';

interface AgentMeta {
  name: string;
  description: string;
  version: string;
  category: string;
  requires?: string[];
  outputs?: string[];
}

async function listAgents() {
  console.log('📚 Home0 Agents Catalog\n');
  
  const categories = ['analysis', 'questions', 'data-gathering', 'negotiation', 'inspection'];
  const allAgents: Record<string, AgentMeta[]> = {};
  
  for (const category of categories) {
    const categoryPath = join('agents', category);
    const agents: AgentMeta[] = [];
    
    try {
      const files = await readdir(categoryPath);
      const mdFiles = files.filter(f => f.endsWith('.md'));
      
      for (const file of mdFiles) {
        const filePath = join(categoryPath, file);
        const content = await readFile(filePath, 'utf-8');
        const { data } = matter(content);
        agents.push(data as AgentMeta);
      }
      
      if (agents.length > 0) {
        allAgents[category] = agents;
      }
      
    } catch (error) {
      // Category directory doesn't exist or can't be read
    }
  }
  
  // Display by category
  for (const [category, agents] of Object.entries(allAgents)) {
    console.log(`## ${category.toUpperCase().replace('-', ' ')}`);
    console.log('');
    
    for (const agent of agents) {
      console.log(`### ${agent.name} (v${agent.version})`);
      console.log(`${agent.description}`);
      
      if (agent.requires && agent.requires.length > 0) {
        console.log(`**Requires:** ${agent.requires.join(', ')}`);
      }
      
      if (agent.outputs && agent.outputs.length > 0) {
        console.log(`**Outputs:** ${agent.outputs.join(', ')}`);
      }
      
      console.log('');
    }
  }
  
  // Summary
  const totalAgents = Object.values(allAgents).reduce((sum, agents) => sum + agents.length, 0);
  console.log(`---\nTotal agents: ${totalAgents}`);
  console.log(`Categories: ${Object.keys(allAgents).length}`);
}

listAgents();