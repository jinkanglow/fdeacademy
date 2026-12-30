import { mobileTools } from './mobileTools.ts'
import { engineeringTools } from './engineeringTools.ts'
import { projectTools } from './projectTools.ts'
export const categories = ['Agent Skills', 'UI / UX', 'Web & Visual', 'Quality', 'MCP', 'AI Agents', 'Observability', 'Deployment', 'Backend & data', 'Security']
const agent = 'ai-engineering/agent-execution-and-harness'
const design = 'architecture/solution-design'
const docs = 'fde-thinking/knowledge-transfer'
export type Copy = [string, string]
type Resource = [string,string,number,string,string,Copy,Copy,Copy]
const entries: Resource[] = [
 ['Apple Design Skill','NutshellEngineering/apple-design-skill',0,'Recommended',design,
 ['Apple platforms','Apple \u5e73\u53f0'],
 ['Review native iOS and macOS interfaces against Apple Human Interface Guidelines with a community-maintained agent skill.','\u4f7f\u7528\u793e\u533a\u7ef4\u62a4\u7684\u667a\u80fd\u4f53\u6280\u80fd\uff0c\u4f9d\u636e Apple \u4eba\u673a\u754c\u9762\u6307\u5357\u5ba1\u67e5 iOS \u548c macOS \u754c\u9762\u3002'],
 ['Point your agent at skills/apple-design-skill. Review an iOS settings screen for Dynamic Type and VoiceOver support, then check the findings against Apple’s guidelines.','\u5c06\u667a\u80fd\u4f53\u6307\u5411 skills/apple-design-skill\uff0c\u68c0\u67e5 iOS \u8bbe\u7f6e\u9875\u7684\u52a8\u6001\u5b57\u4f53\u548c VoiceOver \u652f\u6301\uff0c\u518d\u5bf9\u7167 Apple \u5b98\u65b9\u6307\u5357\u6838\u5bf9\u7ed3\u679c\u3002']],
 ['Superpowers','obra/superpowers',0,'Core',agent,['Delivery','工程交付'],['Plan, test, debug and review agent changes.','设计先行、测试驱动、调试与代码审查。'],['Write a failing test before fixing a bug. Review the diff for scope creep.','修复前先写失败测试，再审查变更是否超出范围。']],
 ['Anthropic Skills','anthropics/skills',0,'Core',agent,['Agent workflows','Agent 能力'],['Package reusable instructions in SKILL.md.','用 SKILL.md 组织可复用工作流。'],['Encode a handoff checklist and test it on a new project. Check runtime compatibility.','将交接清单写成技能，在新项目中验证运行环境兼容性。']],
 ['Vercel Agent Skills','vercel-labs/agent-skills',0,'Recommended',design,['Frontend','前端开发'],['Review React performance and web interfaces.','检查 React 性能和网页交互。'],['Ask for a review of a slow dashboard. Measure before adopting framework-specific advice.','审查慢速仪表盘，实测后再采用框架相关建议。']],
 ['shadcn/ui','shadcn-ui/ui',1,'Recommended',design,['Components','UI 组件'],['Customize React components for complex forms.','定制复杂表单所需的 React 组件。'],['Adapt a dialog to a client workflow. Budget time to maintain copied source.','按客户流程调整对话框，预留维护复制源码的时间。']],
 ['Radix Primitives','radix-ui/primitives',1,'Recommended',design,['Accessibility','可访问性'],['Manage keyboard interaction and focus.','提供键盘操作和焦点管理。'],['Prototype a menu and test Escape. Supply your own styling and accessible labels.','制作菜单并测试 Esc 键，补充样式和无障碍标签。']],
 ['daisyUI','saadeghi/daisyui',1,'Alternative',design,['Styling','UI 样式'],['Build themed interfaces with Tailwind classes.','用 Tailwind 类快速搭建主题界面。'],['Prototype a dashboard with a preset theme. Check brand fit and contrast.','用预设主题搭建仪表盘，检查品牌适配和对比度。']],
 ['Astro Starlight','withastro/starlight',2,'Reference',docs,['Documentation','知识网站'],['Organize Astro documentation and navigation.','组织 Astro 文档和导航。'],['Publish a runbook with a sidebar. Evaluate custom layout needs before migration.','发布带侧栏的操作手册，迁移前评估自定义布局需求。']],
 ['Pagefind','Pagefind/pagefind',2,'Core',docs,['Search','知识检索'],['Index static pages for full-text search.','为静态网站建立全文搜索索引。'],['Index published runbooks after building. Rebuild when content changes.','构建后索引已发布的手册，内容更新时重新构建。']],
 ['Mermaid','mermaid-js/mermaid',2,'Recommended','architecture/system-design-tradeoffs',['Architecture','架构可视化'],['Describe flows and sequences in text.','用文本描述流程和时序。'],['Trace a failed request in a sequence diagram. Split dense diagrams by service.','用时序图追踪失败请求，按服务拆分复杂图表。']],
 ['Playwright','microsoft/playwright',3,'Core',design,['Testing','自动化测试'],['Verify user journeys across browsers.','跨浏览器验证用户流程。'],['Test checkout with role locators. Isolate test data to avoid flaky results.','用角色定位器测试结账流程，隔离测试数据以减少偶发失败。']],
 ['axe-core','dequelabs/axe-core',3,'Core',design,['UX quality','UX 质量'],['Detect common accessibility violations.','自动检测常见无障碍问题。'],['Scan an open dialog and manually check keyboard navigation for issues automation misses.','扫描打开的对话框，再手动检查键盘导航。']],
 ['MCP Reference Servers','modelcontextprotocol/servers',4,'Reference','ai-engineering/agent-protocols-and-state',['Integration','工具集成'],['Study how agents invoke tools through MCP.','学习 Agent 如何通过 MCP 调用工具。'],['Trace a sample tool call locally. Review permissions and authentication before production use.','在本地跟踪示例调用，生产使用前审查权限和认证。']]
]
export const tools = entries.map(([name,repo,category,level,lesson,stage,description,guide]) => ({
 name, repo, category, level, lesson, stage, description, guide
})).concat(projectTools,engineeringTools,mobileTools).map(({category,...tool})=>({
 ...tool, id: tool.repo.endsWith('/cli') ? tool.repo.replace('/','-') : tool.repo.split('/')[1], category:categories[category],
 url: 'https://github.com/' + tool.repo, verified: '2026-12-28'
}))
export function matches(text:string, category:string, selected:string, query:string) {
 return (!selected || selected === category) && text.toLowerCase().includes(query.trim().toLowerCase())
}
