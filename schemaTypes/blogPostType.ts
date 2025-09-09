import {defineField, defineType} from 'sanity'

import {PORTABLE_TEXT_BLOCK} from '../constant'

export const blockContentSchema = {
  name: 'body',
  type: 'array',
  of: [
    PORTABLE_TEXT_BLOCK,
    {
      type: 'image',
    },
  ],
}

export default defineType({
  name: 'blogPostType',
  title: 'Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'localeString',
    }),

    defineField(blockContentSchema),
  ],
  preview: {
    select: {
      title: 'title.EN_CA',
    },
  },
})
