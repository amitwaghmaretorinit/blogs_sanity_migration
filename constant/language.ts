const languages = [
  {
    id: 'en-ca',
    title: 'EN_CA',
    isDefault: true,
    description: 'English (Canada)',
  },
  {id: 'fr-ca', title: 'FR_CA', description: 'French (Canada)'},
  {id: 'en-us', title: 'EN_US', description: 'English (US)'},
]

export const LANGUAGE_LABEL_MAP: Record<string, string> = {
  'en-ca': 'CA/EN',
  'fr-ca': 'CA/FR',
  'en-us': 'US/EN',
}

export const LANGUAGE_CODE_MAP: Record<string, string> = {
  'en-ca': 'EN_CA',
  'fr-ca': 'FR_CA',
  'en-us': 'EN_US',
}

const i18n = {
  languages,
  base: languages.find((item) => item.isDefault)?.id,
}

const googleTranslateLanguages = languages.map(({id, title}) => ({
  id,
  title,
}))

export {i18n, googleTranslateLanguages}
