import fs from 'node:fs'
import {createHash} from 'node:crypto'


const words = text => text.toLowerCase().match(/[a-z0-9]+|\p{Script=Han}/gu) ?? []

export function search(index,task,language){
  const terms = new Set(words(task))
  return index.filter(row=>!language || !row.language || row.language===language).map(row=>{
    const title = new Set(words([row.id,row.title].join(' ')))
    const body = new Set(words([row.description,...row.topics].join(' ')))
    let score = 0
    for(const term of terms) score += title.has(term)?3:body.has(term)?1:0
    return {id:row.id,score}
  }).filter(row=>row.score).sort((a,b)=>b.score-a.score || a.id.localeCompare(b.id))
}

export function pack({task,repository='',pages=[],judgments=[],budget},root='dist',rules){
  const catalog = JSON.parse(fs.readFileSync(root+'/agent/knowledge/catalog.json','utf8'))
  const selected = pages.map(id=>{
    const page = catalog.find(row=>row.id===id)
    if(!page) throw Error('Unknown page '+id)
    return page
  })
  const ids = new Set([...judgments,...selected.flatMap(page=>page.judgments)])

  const result = {task,repository,judgments:[],pages:[],omitted:[],questions:[]}
  const fits = ()=>Buffer.byteLength(JSON.stringify(result))<=budget
  if(!Number.isSafeInteger(budget)||!fits()) throw Error('Invalid or insufficient byte budget')
  for(const id of ids){
    const rule = rules.find(row=>row.id===id)
    if(!rule) throw Error('Unknown judgment '+id)
    const {version,applicability,required_evidence,decision,verification,failure_modes} = rule
    result.judgments.push({id,version,url:'/agent/judgments/'+id+'.json',applicability,required_evidence,decision,verification,failure_modes})
    result.questions.push(...required_evidence)
    if(!fits()) throw Error('Budget too small for required judgment evidence and verification')
  }
  for(const page of selected){
    const bytes = fs.readFileSync(root+new URL(page.markdown).pathname)
    if(createHash('sha256').update(bytes).digest('hex')!==page.hash) throw Error('Stale page '+page.id)
    const excerpt = bytes.toString().split(/\n(?=## )/).find(part=>words(task).some(word=>words(part).includes(word))) ?? page.description
    result.pages.push({id:page.id,url:page.markdown,hash:page.hash,source_judgments:page.source_judgments,excerpt:excerpt.slice(0,1600)})
    if(!fits()){
      result.pages.pop()
      result.omitted.push(page.id)
    }
  }
  if(!fits()) throw Error('Budget too small for provenance')
  return result
}
