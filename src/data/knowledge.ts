import {origin} from './origin'
import {sourceJudgments} from './sourceJudgments'
import { getCollection } from 'astro:content'
import { createHash } from 'node:crypto'
import { registry } from '../../agent/skills/fde-engineering/runtime.mjs'

export const rules = registry()
export const relatedRules = (source:string) => rules.filter((rule:any)=>rule.source_lessons.includes(source))

export async function pages(site = new URL(origin)){
  const lessons = await getCollection('lessons')
  const tracks = await getCollection('tracks', entry=>!entry.data.draft)
  const entries = [...lessons,...tracks].map(entry=>{
    const lesson = entry.collection==='lessons'
    const data = entry.data
    const language = lesson ? entry.id.split('/')[0] : entry.data.locale
    const area = lesson ? entry.data.section : entry.data.track
    const slug = entry.id.split('/').at(-1)
    const type = lesson?'learn':'tracks'
    const id = [language,type,area,slug].join('/')
    const html = new URL(id,site).href
    const markdown = html+'.md'
    const judgments = lesson ? relatedRules(area+'/'+slug).map((r:any)=>r.id) : []
    const topics = lesson ? [area,slug] : [area,slug,...entry.data.keywords]
    const updated = lesson ? undefined : entry.data.lastUpdated.toISOString()
    const status = lesson ? entry.data.status : undefined
    const body = (entry.body??'')
      .replace(/^import MermaidDiagram from .*\.astro["'];?$/gm,'')
      .replace(/<div className="discovery-framework">([\s\S]*?)<\/div>/g,'$1')
      .replace(/\]\((\.{1,2}\/[^)]+)\)/g,(_,href)=>']('+new URL(href,html+'/').href+')')
      .replace(/<figure\b[^>]*>([\s\S]*?)<\/figure>/g,(_,figure)=>{
      const caption = figure.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)?.[1]
      return caption ? '\n> '+caption.trim()+'\n' : figure.replace(/<svg\b[\s\S]*?<\/svg>/g,'')
    }).replace(/<MermaidDiagram[^>]*>([\s\S]*?)<\/MermaidDiagram>/g,(_,diagram)=>'\n```mermaid\n'+diagram.trim()+'\n```\n')
    const source_judgments = '/agent/judgments/sources/'+id+'.json'
    const sections = sourceJudgments(body,data.title)
    const content = [
      '# '+data.title, data.description, 'Source: '+html, 'Language: '+language,
      status && 'Status: '+status, updated && 'Updated: '+updated, body,
      '[Source judgments]('+new URL(source_judgments,site)+')',
      ...judgments.map((id:string)=>'- ['+id+']('+new URL('/agent/judgments/'+id+'.json',site)+')')
    ].filter(Boolean).join('\n\n')+'\n'
    const hash = createHash('sha256').update(content).digest('hex')
    const references = lesson ? entry.data.related : entry.data.relatedArticles
    return {id,source_judgments,sections,content_type:lesson?"lesson":"article",canonical_url:html,markdown_url:markdown,judgment_ids:judgments,content_hash:"sha256:"+hash,title:data.title,description:data.description,language,type,area,topics,updated,status,html,markdown,judgments,hash,references,content}
  }).sort((a,b)=>a.id.localeCompare(b.id))
  const lookup = new Map(entries.map(p=>[p.language+'/'+p.id.split('/').at(-1),p.id]))
  return entries.map(p=>({...p,related:p.references.map(s=>lookup.get(p.language+'/'+s.split('/').at(-1))).filter(Boolean)}))
}
