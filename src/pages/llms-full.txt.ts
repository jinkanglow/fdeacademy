import {pages} from '../data/knowledge'
export async function GET({site}:any){
  const entries = await pages(site)
  return new Response(entries.map(p=>p.content).join('\n---\n\n'))
}
