import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shout } from '../strings.js'

test('shout returns the text in uppercase', () => {
  assert.equal(shout('Hello, world!'), 'HELLO, WORLD!')
})
