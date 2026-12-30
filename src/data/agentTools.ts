import { tools } from './tools.ts'
import { candidates } from './agentCandidates.ts'
import github from './agentGitHub.json'

const excluded = new Set(candidates.map(row=>row[1].toLowerCase()))
const priority = ['AI Agents','MCP','Observability','Security','Backend & data','Deployment','Quality']
const toolsByRole = tools.filter(tool=>priority.includes(tool.category) && !excluded.has(tool.repo.toLowerCase()))
const fromLibrary = toolsByRole.map(tool=>({
 ...tool, category:tool.category,
 source:'library'
}))
const fromGitHub = github.map(item=>({
 name:item.name.split('/')[1],repo:item.name,url:'https://github.com/'+item.name,
 category:item.category,
 description:[item.description,item.description],guide:[],id:'',source:'github'
}))
const featured = ['openai-agents-python','pydantic-ai','crewAI','semantic-kernel','llama_index','qdrant','litellm','vllm','inspector','phoenix','opa','keycloak']
const selected = [...fromLibrary,...fromGitHub.filter(t=>t.category!=='Agent Skills' && !t.repo.toLowerCase().includes('skill'))]
export const agentTools = selected.sort((a,b)=>Number(featured.includes(b.id))-Number(featured.includes(a.id)))
 .slice(0,100-candidates.length)
