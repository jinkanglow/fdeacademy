import assert from 'node:assert/strict'
import {limitFunction} from './index.js'

const queue = limitFunction(async value => value, {concurrency: 1, rejectOnClear: true})
assert.equal(typeof queue.clearQueue, 'function')
const running = queue('running')
const pending = queue('queued')
queue.clearQueue()
await assert.rejects(pending, {name: 'AbortError'})
assert.equal(await running, 'running')
assert.equal(await queue('again'), 'again')
console.log('independent check passed')
