import { test } from 'node:test'
import assert from 'node:assert/strict'
import { shout, whisper } from '../strings.js'

test('shout returns the text in uppercase', () => {
  assert.equal(shout('Hello, world!'), 'HELLO, WORLD!')
})

test('whisper returns the text in lowercase', () => {
  assert.equal(whisper('Hello, WORLD!'), 'hello, world!')
})
