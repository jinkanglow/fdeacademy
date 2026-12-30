import {test} from 'node:test'
import assert from 'node:assert/strict'
import retry from './index.js'

test('fractional delay retains timer precision', async () => {
  const delays = []
  const failure = new Error('failure')
  await assert.rejects(retry(async () => { throw failure }, {
    retries: 1, minTimeout: 20, maxTimeout: 0.25,
    onFailedAttempt: info => delays.push(info.retryDelay)
  }), error => error === failure)
  assert.deepEqual(delays, [1, 0])
})
