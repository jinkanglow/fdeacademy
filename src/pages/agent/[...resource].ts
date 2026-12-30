import {qualification} from '../../data/qualification'
import {pages} from '../../data/knowledge'
import {registry,schema} from '../../../agent/skills/fde-engineering/runtime.mjs'
import {readFileSync} from 'node:fs'
import {challenges,evidence} from '../../data/judgmentEvidence'

export async function getStaticPaths({site}:any){
  const rules = registry()
  const index = rules.map(({id,version,domain,question,review_status}:any)=>({id,version,domain,question,review_status,url:'/agent/judgments/'+id+'.json'}))
  const entries = await pages(site)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const catalog = entries.map(({content, sections,...page})=>page)
  const sources = entries.map(({id,title,language,area,source_judgments,sections})=>({
    id,title,language,area,url:source_judgments,sections:sections.length,
    criteria:sections.reduce((total,section)=>total+section.criteria.length,0)
  }))
  const topics:Record<string,string[]> = Object.create(null)
  for(const page of catalog){
    for(const topic of page.topics) if(topic) (topics[topic]??=[]).push(page.id)
  }
  const resources = {
    ...qualification,
    'pages/index.json':catalog,
    'knowledge/catalog.json':catalog,
    'knowledge/topics.json':topics,
    'knowledge/relationships.json':catalog.map(({id,related,judgments})=>({id,related,judgments})),
    'knowledge/search-index.json':[
      ...catalog.map(({id,title,description,topics,language,judgments})=>({id,title,description,topics,language,judgments})),
      ...rules.map((r:any)=>({id:r.id,title:r.question,description:r.zh,topics:[r.domain,...r.applicability.predicates],judgments:[r.id]}))
    ],
    'benchmarks/index.json':{challenges:'/agent/benchmarks/challenges.json',judgments:index.map((r:any)=>'/agent/judgments/'+r.id+'/evidence.json')},
    'benchmarks/challenges.json':challenges,
    ...Object.fromEntries(rules.flatMap((r:any)=>[
      ['judgments/'+r.id+'/evidence.json',evidence(r.id,r.version)],
      ['judgments/'+r.id+'/history.json',[{version:r.version,status:r.review_status}]]
    ])),
    'manifest.json':{qualification:'/agent/qualification/index.json',decisions:'/agent/decisions/index.json',version:'1.2.0',languages:['en','zh'],formats:['html','markdown','json'],schemaVersions:{judgment:1,catalog:1},llms:'/llms.txt',catalog:'/agent/knowledge/catalog.json',pages:'/agent/pages/index.json',topics:'/agent/knowledge/topics.json',relationships:'/agent/knowledge/relationships.json',search:'/agent/knowledge/search-index.json',sourceJudgments:'/agent/judgments/sources/index.json',index:'/agent/judgments/index.json',skill:'/agent/skills/fde-engineering/SKILL.md',schema:'/agent/schemas/judgment.schema.json',results:'/agent/benchmarks/results.json'},
    'judgments/index.json':index,
    'judgments/sources/index.json':sources,
    ...Object.fromEntries(entries.map(({id,html,title,sections,judgments,hash})=>[
      'judgments/sources/'+id+'.json',
      {id,title,source:html,content_hash:'sha256:'+hash,reviewed_rules:judgments,sections}
    ])),
    'schemas/judgment.schema.json':schema,
    'benchmarks/results.json':JSON.parse(readFileSync('benchmarks/results.json','utf8')),
    'skills/fde-engineering/SKILL.md':readFileSync('agent/skills/fde-engineering/SKILL.md','utf8'),
    ...Object.fromEntries(rules.map((r:any)=>['judgments/'+r.id+'.json',r]))
  }
  return Object.entries(resources).map(([resource,value])=>({params:{resource},props:{value}}))
}
export const GET = ({props}:any)=>typeof props.value==='string'?new Response(props.value):Response.json(props.value)

