import {defineField, defineType} from 'sanity'

export const blockContentSchema = {
  name: 'body',
  type: 'array',
  of: [
    {type: 'block'},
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
      type: 'string',
    }),

    defineField(blockContentSchema),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
})
