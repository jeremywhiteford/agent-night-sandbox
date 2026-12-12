import { test } from 'node:test'
import assert from 'node:assert/strict'
import { add, clamp } from '../math.js'

test('add returns the sum of two numbers', () => {
  assert.equal(add(2, 3), 5)
})

test('clamp keeps values within the inclusive bounds', () => {
  assert.equal(clamp(-1, 0, 10), 0)
  assert.equal(clamp(0, 0, 10), 0)
  assert.equal(clamp(5, 0, 10), 5)
  assert.equal(clamp(10, 0, 10), 10)
  assert.equal(clamp(11, 0, 10), 10)
})
