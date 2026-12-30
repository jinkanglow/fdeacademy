const signals = {
  decision: /\b(?:choose|prefer|use|avoid|keep|require|design|define|set|separate|limit|ensure|route|apply|start|stop|switch|prioritize|reject|allow|adopt|replace|treat|reduce|add|build|store|record|assign|protect|move|split|make|consider|select|should|must|need|never|always|recommend|decide|instead|rather than)\b|选择|优先|使用|避免|保留|要求|设计|定义|限制|确保|采用|停止|切换|拒绝|允许|记录|应当|应该|必须|需要|不要|建议|决定|而非|改用|先.{1,20}再|优选|禁用|分离|隔离|分区|回滚|降级|路由|分流|按需|按.{1,12}分|(?:^|[，。；])(?:先|需|限|保|设|定|禁|停|改|分|拒|用|选|依|按|引|配|记|留|退|查|修|做|纳|建|加|给|取|删|防|防止|拆|控|压|将|让|可用)/i,
  verification: /\b(?:test|verify|validate|check|measure|compare|inspect|monitor|trace|replay|audit|confirm|evaluate|observe|track|assess|simulate|exercise|benchmark|review|log|sample|calculate)\b|测试|验证|检查|测量|比较|监控|追踪|重放|审计|确认|评估|观察|跟踪|模拟|复盘|核对|计算|对照|基准|实测|验收|验算|复测|回放|试验|(?:^|[，。；])(?:测|验|查|算|评|看|核|记|量|比|观|数|问|标|跑|试|查证)/i,
  tradeoff: /\b(?:risk|cost|trade.?off|failure|fail|fails|unsafe|wrong|error|loss|but|however|instead|versus|overhead|bottleneck|regression|delay|latency|expensive|cheaper|slower|faster|higher|lower|worse|better|breaks|cannot|without|unless)\b|风险|成本|取舍|权衡|失败|错误|损失|但|然而|开销|瓶颈|退化|延迟|更快|更慢|更高|更低|不能|否则|除非|故障|失效|误判|误差|超时|退化|损害|泄露|放大|不一致|偏差|积压|丢失|过载|饱和|重复|误用|重试|危险|冲突|过期|代价|受损|误报|漏报|失真|偏移|回本|可失|不属/i,
  condition: /\b(?:if|when|where|unless|only|depends|under|before|after|until|during|provided|threshold|trigger|boundary|scenario|case)\b|如果|若|当|只有|取决|条件|之前|之后|直到|期间|阈值|触发|边界|场景|案例|前提|假设|依赖|门槛|目标|峰值|上限|下限|余量|约束|时需|时应|时可|时才|时敏|先.{1,20}后|(?:^|[，。；])(?:若|如|在|当|遇|缺|无|有|欲|仅|需|按)|\d+(?:%|％|倍|小时|秒|分钟|天|周|次|个|条|实例|请求|KiB|MiB|GiB)/i
}

const clean = (s:string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g,'$1')
  .replace(/<[^>]+>/g,'').replace(/[*`]/g,'').replace(/^\s*(?:[-+>]|\d+\.)\s+/,'')
  .replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&amp;','&').trim()

export function sourceJudgments(body:string, title:string) {
  const sections = new Map<string, {text:string, signals:string[]}[]>()
  let heading = title
  let table:string[] = []
  let fenced = false
  const seen = new Set<string>()
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) fenced = !fenced
    if (fenced || !line.trim() || /^\s*(?:import |export |>|\[\^|---)/.test(line)) continue
    if (/^#{1,6}\s/.test(line)) {
      heading = clean(line.replace(/^#+\s*/, ''))
      continue
    }
    if (/^(?:sources?|references?|further reading|bibliography|参考|来源|延伸阅读)/i.test(heading)) continue
    const row = line.trim().startsWith('|')
    let text = clean(line)
    if (row) {
      const cells = line.trim().slice(1).replace(/\|$/,'').split('|').map(clean)
      if (cells.every(c=>/^:?-+:?$/.test(c))) continue
      if (!table.length) {
        table = cells
        continue
      }
      text = cells.map((cell,i)=>[table[i],cell].filter(Boolean).join(' — ')).join(' · ')
    } else table = []
    if (!text || seen.has(text)) continue
    if (!row && /[:：]$/.test(text)) {
      heading = text.slice(0,-1)
      continue
    }
    const tags = Object.entries(signals).filter(([,pattern])=>pattern.test(text)).map(([key])=>key)
    if (row) tags.push('comparison')
    if (!tags.length) continue
    seen.add(text)
    if (!sections.has(heading)) sections.set(heading,[])
    sections.get(heading)!.push({text,signals:tags})
  }
  if (![...sections.values()].some(items=>items.some(item=>item.signals.includes('decision') || item.signals.includes('verification')))) {
    throw new Error('No decision or verification criteria in '+title)
  }
  return [...sections].map(([heading, criteria])=>({heading,criteria}))
}
