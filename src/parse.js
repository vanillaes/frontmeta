/**
 * @typedef {object} Document
 * @property {{[key: string]: string}} [meta] - a dictionary representing the document metadata
 * @property {string} [body] - the document body
 */

/**
 * Parse a file that contains FrontMeta
 * @param {string} frontmeta the FontMeta
 * @returns {object} an object containing 'meta' and 'body' fields
 */
export function parse (frontmeta = '') {
  /** @type {{[key: string]: string}} */
  const meta = {}
  let body = ''

  /** @type {RegExpExecArray | null} */
  let matches
  let match = ''
  let state = 0
  let dashes = 0
  let noMeta = false
  let key = ''
  let value = ''

  const lexer = /-|:|\r\n|\n|\r|\s|[^:\s\r\n]+/y

  while ((matches = lexer.exec(frontmeta)) !== null) {
    match = matches[0]

    switch (state) {
      case 0: // start of the file
        switch (true) {
          case match === '-':
            dashes++
            state = 1
            break
          case /^(\s)$/.test(match):
            state = 0
            break
          default:
            noMeta = true
            break
        }
        break
      case 1: // opening dash marker
        switch (true) {
          case match === '-':
            dashes++
            state = 1
            break
          case /^(\r\n|\n|\r)$/.test(match):
            if (dashes < 3) {
              throw Error('ERR: Meta boundary must have at least 3 dashes')
            }
            state = 2
            break
          default:
            break
        }
        break
      case 2: // meta-key or closing dash marker
        switch (true) {
          case match === ':':
            state = 3
            break
          case /^(\r\n|\n|\r)$/.test(match):
            if (!/^-+$/.test(key)) {
              throw Error('ERR: Broken key:value pair')
            }
            if (key.length < 3) {
              throw Error('ERR: Meta boundary must have at least 3 dashes')
            }
            return { meta, body: frontmeta.slice(lexer.lastIndex) }
          case /^(\s)$/.test(match):
            break
          default:
            key += match
            state = 2
            break
        }
        break
      case 3: // meta-value
        switch (true) {
          case /^(\r\n|\n|\r)$/.test(match):
            state = 2
            meta[key] = value.trimEnd()
            key = ''
            value = ''
            break
          case (value === '' && /^(\s)$/.test(match)):
            break
          default:
            state = 3
            value += match
            break
        }
        break
    }

    if (noMeta) {
      body = frontmeta
      break
    }
  }

  return { meta, body }
}
