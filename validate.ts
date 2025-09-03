#!/usr/bin/env bun
/**
 * Validate all agent markdown files have proper structure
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

async function validateAgent(filePath: string): Promise<{ valid: boolean; errors: string[] }> {
  const errors: string[] = [];
  
  try {
    const content = await readFile(filePath, 'utf-8');
    const { data, content: markdown } = matter(content);
    const meta = data as AgentMeta;
    
    // Check required frontmatter fields
    if (!meta.name) errors.push('Missing required field: name');
    if (!meta.description) errors.push('Missing required field: description');
    if (!meta.version) errors.push('Missing required field: version');
    if (!meta.category) errors.push('Missing required field: category');
    
    // Check markdown structure
    if (!markdown.includes('## Purpose')) errors.push('Missing ## Purpose section');
    if (!markdown.includes('## Instructions')) errors.push('Missing ## Instructions section');
    if (!markdown.includes('## Output Format')) errors.push('Missing ## Output Format section');
    
    // Validate category
    const validCategories = ['analysis', 'questions', 'data-gathering', 'negotiation', 'inspection'];
    if (meta.category && !validCategories.includes(meta.category)) {
      errors.push(`Invalid category: ${meta.category}. Must be one of: ${validCategories.join(', ')}`);
    }
    
    // Check filename matches name in frontmatter
    const fileName = filePath.split('/').pop()?.replace('.md', '');
    if (fileName !== meta.name) {
      errors.push(`Filename (${fileName}) doesn't match agent name (${meta.name})`);
    }
    
  } catch (error) {
    errors.push(`Failed to parse file: ${error}`);
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

async function validateAll() {
  console.log('🔍 Validating all agents...\n');
  
  const categories = ['analysis', 'questions', 'data-gathering', 'negotiation', 'inspection'];
  let totalAgents = 0;
  let validAgents = 0;
  let hasErrors = false;
  
  for (const category of categories) {
    const categoryPath = join('agents', category);
    
    try {
      const files = await readdir(categoryPath);
      const mdFiles = files.filter(f => f.endsWith('.md'));
      
      console.log(`📁 ${category}/`);
      
      for (const file of mdFiles) {
        totalAgents++;
        const filePath = join(categoryPath, file);
        const result = await validateAgent(filePath);
        
        if (result.valid) {
          console.log(`  ✅ ${file}`);
          validAgents++;
        } else {
          console.log(`  ❌ ${file}`);
          result.errors.forEach(err => console.log(`     - ${err}`));
          hasErrors = true;
        }
      }
      
      console.log('');
      
    } catch (error) {
      console.log(`  ⚠️  Could not read category: ${error}\n`);
    }
  }
  
  // Summary
  console.log('📊 Summary');
  console.log(`Total agents: ${totalAgents}`);
  console.log(`Valid agents: ${validAgents}`);
  console.log(`Invalid agents: ${totalAgents - validAgents}`);
  
  if (hasErrors) {
    console.log('\n❌ Validation failed! Fix the errors above.');
    process.exit(1);
  } else {
    console.log('\n✅ All agents are valid!');
  }
}

validateAll();