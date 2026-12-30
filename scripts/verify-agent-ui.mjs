import {chromium} from 'playwright'
import {createServer} from 'node:http'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const server = createServer((req,res)=>{
  const path = new URL(req.url,'http://localhost').pathname
  const target = (process.env.FDE_DX_OUTPUT || 'dist')+path
  const file = fs.statSync(target,{throwIfNoEntry:false})?.isDirectory()?target+'/index.html':target
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()) return res.writeHead(404).end()
  res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html; charset=utf-8')
  res.end(fs.readFileSync(file))
})
server.listen(0,'127.0.0.1')
const browser = await chromium.launch()
try {
  const page = await browser.newPage({viewport:{width:390,height:800},permissions:['clipboard-read','clipboard-write']})
  page.setDefaultTimeout(5000)
  for(const locale of ['en','zh']){
    const base = 'http://127.0.0.1:'+server.address().port
    const path = '/'+locale+'/learn/data-systems/payment-and-wallet-design'
    await page.goto(base+path+'/')
    const panel = page.locator('.agent-panel')
    await panel.locator('button').nth(1).click()
    await panel.locator('[role=status]').getByText(locale==='en'?'Copied':'已复制').waitFor()
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'https://fdeacademy.com'+path+'.md')
    await panel.locator('button').first().click()
    await page.waitForFunction(async()=> (await navigator.clipboard.readText()).includes('HTTP'))
    const prompt = await page.evaluate(()=>navigator.clipboard.readText())
    assert.ok(prompt.includes('https://fdeacademy.com'+path+'.md'))
    assert.ok(prompt.includes(locale==='zh'?'简短引文':'short supporting quote'))
    assert.ok(!prompt.includes('???'))
    await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined}))
    await panel.locator('button').nth(1).click()
    assert.equal(await panel.locator('textarea').inputValue(),'https://fdeacademy.com'+path+'.md')
    assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth))
    await page.goto(base+'/'+locale+'/use-with-agent/')
    const guide = page.locator('.agent-panel')
    const markdown = await guide.locator('.actions a').getAttribute('href')
    assert.equal(markdown,path+'.md')
    const document = await page.request.get(base+markdown)
    assert.ok(document.ok())
    const title = (await document.text()).split('\n')[0].trim().slice(2)
    const search = new URL(await guide.locator('a[href*="/search?"]').getAttribute('href'),base)
    assert.equal(search.searchParams.get('q'),title)
    const judgment = await guide.locator('a[href*="/judgments#"]').getAttribute('href')
    await page.goto(base+judgment)
    await page.locator('#payment-idempotency').waitFor()
    await page.goto(base+'/'+locale+'/use-with-agent/')
    for(const command of ['codex --version','npm ci','node agent/skills/fde-engineering/runtime.mjs select REPOSITORY "payment retry"']){
      await page.locator('button[data-copy]').filter({visible:true}).evaluateAll((buttons,value)=>{
        const match = buttons.find(button=>button.dataset.copy===value)
        if(!match) throw Error('Missing command '+value)
        /** @type {HTMLElement} */ (match).click()
      },command)
      await page.waitForFunction(async value=>(await navigator.clipboard.readText())===value,command)
    }
    await page.locator('.agent-panel button[data-copy]').first().click()
    await page.locator('.agent-panel [role=status]').getByText(locale==='en'?'Copied':'已复制').waitFor()
  }
  console.log('Mobile clipboard checks passed')
} finally {
  await browser.close()
  server.close()
  server.closeAllConnections()
}


