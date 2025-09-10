import {JSDOM} from 'jsdom'
import {Schema} from '@sanity/schema'
import blogPostType from '../schemaTypes/blogPostType'
import {htmlToBlocks} from '@portabletext/block-tools'
import localeString from '../schemaTypes/localeString'

// Compile a minimal schema for CLI usage to avoid Studio-only builtin types
const defaultSchema = Schema.compile({
  types: [localeString, blogPostType],
})
const blockContentSchema = defaultSchema
  .get('blogPostType')
  .fields.find((field: any) => field.name === 'body').type
export const htmlToBlockContent = (html: any) => {
  return htmlToBlocks(html, blockContentSchema, {
    parseHtml: (html) => new JSDOM(html).window.document,
    rules: [
      {
        deserialize(node, next, block) {
          const el = node

          return undefined
        },
      },
    ],
  })
}
