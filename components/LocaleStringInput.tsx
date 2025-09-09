import {Box, Tab, TextArea} from '@sanity/ui'
import {set, unset} from 'sanity'
import {useCallback, useState} from 'react'

import {ObjectInputProps} from 'sanity'
import {i18n} from '../constant/language'

export function LocaleStringInput(props: ObjectInputProps) {
  const {value = {}, onChange, elementProps} = props
  const [activeTab, setActiveTab] = useState(i18n.languages[0].title)
  console.log({props})
  const handleTabChange = useCallback((tabName: string) => {
    setActiveTab(tabName)
  }, [])

  const handleChange = useCallback(
    (lang: string, newValue: string) => {
      if (!newValue) {
        onChange(unset())
        return
      }
      onChange(set({...value, [lang]: newValue}))
    },
    [onChange, value],
  )

  return (
    <Box>
      <div
        style={{
          borderBottom: '1px solid var(--card-border-color)',
          marginBottom: '1rem',
          overflowX: 'auto',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
        className="hide-scrollbar"
      >
        <style>
          {`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>
        <div
          role="tablist"
          style={{
            display: 'flex',
            gap: '8px',
            minWidth: 'min-content',
            paddingBottom: '4px',
          }}
        >
          {i18n.languages.map((lang) => (
            <Tab
              key={lang.title}
              id={`tab-${lang.title}`}
              label={lang.title}
              selected={activeTab === lang.title}
              onClick={() => handleTabChange(lang.title)}
              aria-controls={`panel-${lang.title}`}
              style={{
                padding: '0.5rem 1rem',
                borderBottom: activeTab === lang.title ? '2px solid var(--brand-primary)' : 'none',
                color:
                  activeTab === lang.title
                    ? 'var(--brand-primary)'
                    : 'var(--card-focus-ring-color)',
                cursor: 'pointer',
                fontWeight: activeTab === lang.title ? '500' : '400',
                whiteSpace: 'nowrap',
              }}
            />
          ))}
        </div>
      </div>
      <Box>
        {i18n.languages.map((lang) => (
          <div
            key={lang.title}
            id={`panel-${lang.title}`}
            role="tabpanel"
            aria-labelledby={`tab-${lang.title}`}
            style={{display: activeTab === lang.title ? 'block' : 'none'}}
          >
            <TextArea
              value={(value as Record<string, string>)?.[lang.title] || ''}
              onChange={(e) => handleChange(lang.title, e.currentTarget.value)}
              placeholder={`Enter ${lang.title} text...`}
              rows={props?.schemaType?.options?.rows ?? 1}
              {...elementProps}
              disabled={props?.readOnly}
            />
          </div>
        ))}
      </Box>
    </Box>
  )
}
