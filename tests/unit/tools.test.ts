import skills from '../../src/data/aiSkills.json'
import { agentTools } from '../../src/data/agentTools'
import { candidates } from '../../src/data/agentCandidates'
﻿import { existsSync } from 'node:fs'
import { expect, test } from 'vitest'
import { matches, tools, categories } from '../../src/data/tools'

test('search and category intersect', () => {
 expect(matches('Playwright 自动化测试','Quality','Quality',' PLAY ')).toBe(true)
 expect(matches('Playwright','Quality','UI / UX','play')).toBe(false)
 expect(matches('自动化测试','Quality','','测试')).toBe(true)
})
test('resources have bilingual copy, GitHub URLs and valid lessons', () => {
 expect(tools).toHaveLength(301)
 expect(new Set(tools.map(tool=>tool.id)).size).toBe(301)
 for(const tool of tools){
  expect(categories).toContain(tool.category)
  expect(tool.url).toMatch(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/)
  for(const copy of [tool.stage,tool.guide,tool.description]){
   expect(copy[0]).toMatch(/[a-z]/i)
   expect(copy[1]).toMatch(/\p{Script=Han}/u)
  }
  for(const locale of ['en','zh']){
   expect(existsSync('src/content/lessons/'+locale+'/'+tool.lesson+'.mdx')).toBe(true)
  }
 }
})

test('enterprise candidates include unique AI skills and supporting tools',()=>{
 const repos = [...candidates.map(row=>row[1]),...agentTools.map(tool=>tool.repo)]
 expect(repos).toHaveLength(100)
 expect(new Set(repos.map(repo=>repo.toLowerCase())).size).toBe(100)
 expect(agentTools.every(tool=>tool.category!=='AI skills')).toBe(true)
})
test('AI skills have distinct names and direct definition paths',()=>{
 expect(skills).toHaveLength(500)
 expect(new Set(skills.map(skill=>skill.name.toLowerCase())).size).toBe(500)
 expect(skills.every(skill=>skill.path.endsWith('/SKILL.md'))).toBe(true)
 expect(skills.some(skill=>skill.name==='apple-design-skill')).toBe(true)
})
