import {defineConfig} from 'sanity'
import {schemaTypes} from './schemaTypes'
import {simplerColorInput} from 'sanity-plugin-simpler-color-input'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'

export default defineConfig({
  name: 'default',
  title: 'blogs_migration',

  projectId: '5j3ffrbu',
  dataset: 'production',

  plugins: [
    structureTool(),
    visionTool(),
    simplerColorInput({
      // Note: These are all optional
      defaultColorFormat: 'rgba',
      defaultColorList: [
        {label: 'Light', value: '#ffffff'},
        {label: 'Dark', value: '#333333'},
        {label: 'Brand', value: '#ca786d'},
        {label: 'Accent', value: '#626754'},
        {label: 'Custom...', value: 'custom'},
      ],
      enableSearch: true,
      showColorValue: true,
    }),
  ],

  schema: {
    types: schemaTypes,
  },
})
