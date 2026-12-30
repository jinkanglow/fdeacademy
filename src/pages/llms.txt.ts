import {pages} from '../data/knowledge'
export async function GET({site}:any){
  const entries = await pages(site)
  return new Response(['# FDE Academy','- [Catalog](/agent/knowledge/catalog.json)','- [Manifest](/agent/manifest.json)','- [Judgments](/agent/judgments/index.json)','- [Guide](/en/use-with-agent)','- [使用指南](/zh/use-with-agent)',...entries.map(p=>'- ['+p.title+']('+p.markdown+')')].join('\n'))
}
