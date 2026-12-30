import assert from 'node:assert/strict'
import limit from './index.js'

const schedule = limit(1)
function* items() {
  yield 'north'
  yield 'south'
}
assert.deepEqual(await schedule.map(items(), (value, i) => value + i), ['north0', 'south1'])
assert.deepEqual(await schedule.map(new Set([4, 7]), value => value * 2), [8, 14])
assert.equal(schedule.activeCount, 0)
console.log('independent check passed')
