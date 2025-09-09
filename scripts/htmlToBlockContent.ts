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
          if (node.nodeName.toLowerCase() === 'figure') {
            //@ts-ignore
            const img = el.querySelector('img')
            const imgSrc = img?.getAttribute('src')
            if (!img || !imgSrc) {
              return undefined
            }
            const altText = img.getAttribute('alt')
            return block({
              _type: 'externalImage',
              url: imgSrc,
              altText,
            })
          }
          if (node.nodeName.toLowerCase() === 'img') {
            //@ts-ignore
            const imgSrc = el?.getAttribute('src')
            if (!imgSrc) {
              return undefined
            }
            //@ts-ignore
            const altText = el?.getAttribute('alt')

            return block({
              _type: 'externalImage',
              url: imgSrc,
              altText,
            })
          }

          return undefined
        },
      },
    ],
  })
}
