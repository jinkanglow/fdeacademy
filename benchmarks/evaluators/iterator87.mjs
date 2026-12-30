import assert from 'node:assert/strict'
import limit from './index.js'

const schedule = limit(1)
const reason = new Error('iterator failure')
const unhandled = []
process.on('unhandledRejection', error => unhandled.push(error))
function* input() {
  yield 1
  throw reason
}
await assert.rejects(schedule.map(input(), async () => { throw new Error('worker') }), e => e === reason)
await schedule(() => {})
await new Promise(resolve => setImmediate(resolve))
assert.equal(unhandled.length, 0)
assert.equal(schedule.activeCount, 0)
console.log('independent check passed')
