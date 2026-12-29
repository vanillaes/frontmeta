import test from 'tape'
import { parse, stringify } from '@vanillaes/frontmeta'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
const basic = require('./__tests__/basic.json')
const noMeta = require('./__tests__/no-meta.json')
const noBody1 = require('./__tests__/no-body1.json')
const noBody2 = require('./__tests__/no-body1.json')
const boundary1 = require('./__tests__/boundary1.json')
const boundary2 = require('./__tests__/boundary2.json')
const whitespace1 = require('./__tests__/whitespace1.json')
const whitespace2 = require('./__tests__/whitespace2.json')
const whitespace3 = require('./__tests__/whitespace3.json')
const whitespace4 = require('./__tests__/whitespace4.json')
const whitespace5 = require('./__tests__/whitespace5.json')
const whitespace6 = require('./__tests__/whitespace6.json')
const whitespace7 = require('./__tests__/whitespace7.json')
const whitespace8 = require('./__tests__/whitespace8.json')

test('BasicUsage', (t) => {
  const input = basic.frontmeta.join('\n')
  const expect = basic.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Multiple metadata lines are parsed before the closing boundary', (t) => {
  const body = 'This is the document body.'
  const meta = { key1: 'value1', key2: 'value2' }
  const input = ['---', 'key1:value1', 'key2:value2', '---', body]

  for (const newline of ['\n', '\r\n', '\r']) {
    t.deepEqual(parse(input.join(newline)), { meta, body })
  }
  t.throws(() => parse('---\na:1\nb:2\n--\nbody'), /at least 3 dashes/)

  t.end()
})

test('Multiple entries round-trip through stringify', (t) => {
  const doc = {
    meta: { title: 'Title', empty: '', 'post-date': '12:30', '-tag': 'test' },
    body: 'first\n---\nlast'
  }

  t.deepEqual(parse(stringify(doc)), doc)

  t.end()
})

test('NoMetadata - if there is no metadata set body to the contents', (t) => {
  const input = noMeta.frontmeta.join('\n')
  const expect = noMeta.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('NoBody1 - if there is no body return just the metadata', (t) => {
  const input = noBody1.frontmeta.join('\n')
  const expect = noBody1.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('NoBody2 - if there is no body except a trailing newline return just the metadata', (t) => {
  const input = noBody2.frontmeta.join('\n')
  const expect = noBody2.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Boundary1 - the opening boundary should have 3 or more dashes', (t) => {
  const input = boundary1.frontmeta.join('\n')

  try {
    parse(input)
  } catch (e) {
    t.pass('Expected exception thrown')
  }

  t.end()
})

test('Boundary2 - the closing boundary should have 3 or more dashes', (t) => {
  const input = boundary2.frontmeta.join('\n')

  try {
    parse(input)
  } catch (e) {
    t.pass('Expected exception thrown')
  }

  t.end()
})

test('Whitespace1 - white space before opening dashes is ignored', (t) => {
  const input = whitespace1.frontmeta.join('\n')
  const expect = whitespace1.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace2 - white space after opening dashes but before newline is ignored', (t) => {
  const input = whitespace2.frontmeta.join('\n')
  const expect = whitespace2.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace3 - whitespace before key is ignored', (t) => {
  const input = whitespace3.frontmeta.join('\n')
  const expect = whitespace3.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace4 - whitespace after key but before : is ignored', (t) => {
  const input = whitespace4.frontmeta.join('\n')
  const expect = whitespace4.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace5 - whitespace after : but before value is ignored', (t) => {
  const input = whitespace5.frontmeta.join('\n')
  const expect = whitespace5.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace6 - whitespace after value but before newline is ignored', (t) => {
  const input = whitespace6.frontmeta.join('\n')
  const expect = whitespace6.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace7 - whitespace before closing dashes is ignored', (t) => {
  const input = whitespace7.frontmeta.join('\n')
  const expect = whitespace7.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})

test('Whitespace8 - whitespace after closing dashes but before newline is ignored', (t) => {
  const input = whitespace8.frontmeta.join('\n')
  const expect = whitespace8.json
  const actual = parse(input)

  t.deepEqual(actual, expect)

  t.end()
})
