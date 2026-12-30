import {test} from 'node:test'
import assert from 'node:assert/strict'
import retry from './index.js'

for (const retries of [0, 1, 3]) {
  test('random draws match permitted delays, budget '+retries, async t => {
    let calls = 0
    let draws = 0
    const delays = []
    const error = new Error('transient')
    t.mock.method(Math, 'random', () => { draws++; return 0.25 })
    await assert.rejects(retry(async () => {
      calls++
      throw error
    }, {retries, minTimeout: 1, randomize: true, onFailedAttempt: info => delays.push(info.retryDelay)}),
    cause => cause === error)
    assert.equal(calls, retries + 1)
    assert.equal(delays.length, calls)
    assert.equal(delays.at(-1), 0)
    assert.equal(draws, retries)
  })
}

test('abort prevents new attempts', async () => {
  const controller = new AbortController()
  const reason = new Error('cancelled')
  let calls = 0
  await assert.rejects(retry(async () => {
    calls++
    controller.abort(reason)
    throw new Error('failed')
  }, {retries: 3, signal: controller.signal}), cause => cause === reason)
  assert.equal(calls, 1)
})
