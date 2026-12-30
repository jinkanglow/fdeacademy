import {pages} from '../data/knowledge'
export async function getStaticPaths({site}:any){
  return (await pages(site)).map(({id,content})=>({params:{page:id},props:{content}}))
}
export const GET = ({props}:any)=>new Response(props.content,{headers:{'Content-Type':'text/markdown; charset=utf-8'}})
