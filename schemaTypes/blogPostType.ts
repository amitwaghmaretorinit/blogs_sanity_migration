import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'blogPostType',
  title: 'Blog',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'localeString',
      title: 'Title',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      options: {
        source: 'title.EN_CA',
        maxLength: 96,
      },
    }),

    defineField({
      name: 'writtenByLabel',
      title: 'Written By Label',
      type: 'localeString',
      description: "Label to display for the author (e.g., 'Written By').",
      initialValue: {
        EN_CA: 'Written By',
        FR_CA: 'Écrit par',
        EN_US: 'Written By',
      },
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      title: 'Published At',
    }),
    defineField({
      name: 'publishedOnLabel',
      title: 'Published On Label',
      type: 'localeString',
      description: "Label to display for the publication date (e.g., 'Published On').",
      initialValue: {
        EN_CA: 'Published On',
        FR_CA: 'Publié le',
        EN_US: 'Published On',
      },
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      title: 'Main Image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'content',
      title: 'Blog Content',
      type: 'localePortableText',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'platform',
              type: 'string',
              title: 'Platform',
              options: {
                list: [
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'Twitter', value: 'twitter'},
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'Pinterest', value: 'pinterest'},
                ],
              },
            },
            {
              name: 'url',
              type: 'string', // to be URL, with schema validation
              title: 'URL',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'buttonText',
      type: 'localeString',
      title: 'Button Text to redirect to the blog post',
      description: 'The text displayed on the CTA button.',
      initialValue: {
        EN_CA: 'READ BLOG',
        EN_US: 'READ BLOG',
        FR_CA: 'LIRE LE BLOG',
      },
    }),
    defineField({
      name: 'suggestedBlogsSectionTitle',
      title: 'Suggested Blogs Section Title',
      type: 'localeString',
      initialValue: {
        EN_CA: 'Suggested Blogs',
        EN_US: 'Suggested Blogs',
        FR_CA: 'Blogs suggérés',
      },
    }),
  ],
  preview: {
    select: {
      title: 'title.EN_CA',
      media: 'mainImage',
    },
  },
})
