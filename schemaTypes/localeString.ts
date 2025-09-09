import {LocaleStringInput} from '../components/LocaleStringInput'
import {defineType} from 'sanity'
import {i18n} from '../constant/language'

export default defineType({
  name: 'localeString',
  type: 'object',
  components: {
    input: LocaleStringInput,
  },
  fields: i18n.languages.map((lang) => ({
    name: lang.title,
    type: 'text',
    title: lang.title,
  })),
})
