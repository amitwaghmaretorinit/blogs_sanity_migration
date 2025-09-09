// /schemas/objects/localePortableText.ts
import {defineField, defineType} from 'sanity'

import {PORTABLE_TEXT_BLOCK} from '../constant'
import {i18n} from '../constant/language'

export default defineType({
  name: 'localePortableText',
  title: 'Localized Portable Text',
  type: 'object',
  fields: i18n.languages.map((lang) =>
    defineField({
      name: lang.title, // e.g. "EN_CA"
      type: 'array',
      title: lang.title,
      of: [
        PORTABLE_TEXT_BLOCK,
        {
          type: 'image',
          options: {hotspot: true},
        },
      ],
    }),
  ),
})
