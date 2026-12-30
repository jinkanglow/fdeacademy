import assert from 'node:assert/strict'
import limit from './index.js'
const schedule = limit(2)
const detached = schedule.map
let active = 0
let peak = 0
const values = await detached([3, 1, 8, 6], async (item, index) => {
  active++
  peak = Math.max(peak, active)
  await new Promise(resolve => setTimeout(resolve, 5))
  active--
  return item + index
})
assert.deepEqual(values, [3, 2, 10, 9])
assert.equal(peak, 2)
assert.equal(schedule.activeCount, 0)
console.log('detached map verified')
