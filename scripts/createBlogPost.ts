import {getCliClient} from 'sanity/cli'
import {htmlToBlockContent} from './htmlToBlockContent'
const client = getCliClient()

type CreateBlogPostArgs = {
  title: string
  portableText: any[]
  localeKey?: 'EN_CA' | 'FR_CA' | 'EN_US'
}

type CreateBlogPostFromHtmlArgs = {
  title: string
  html: string
  localeKey?: 'EN_CA' | 'FR_CA' | 'EN_US'
}

export async function createBlogPostFromPortableText({
  title,
  portableText,
  localeKey = 'EN_CA',
}: CreateBlogPostArgs) {
  const doc = {
    _type: 'blogPostType',
    title: {
      [localeKey]: title,
    },
    body: portableText,
  }

  const created = await client.create(doc)
  return created
}

export async function createBlogPostFromHtml({
  title,
  html,
  localeKey = 'EN_CA',
}: CreateBlogPostFromHtmlArgs) {
  const portableText = await htmlToBlockContent(html)
  return createBlogPostFromPortableText({title, portableText, localeKey})
}

// Allow running as a script: node dist/migrations/createBlogPost.js "Title" "<p>html...</p>"
if (require.main === module) {
  ;(async () => {
    const title = 'Test Blog'
    const html = `
<h1>Hello world!</h1>
<p>This is a paragraph.</p>
<img src="https://example.com/image.jpg" alt="Example image" />
`

    const created = await createBlogPostFromHtml({title, html})
    console.log(created)
  })().catch((err) => {
    // eslint-disable-next-line no-console
    console.error(err)
    process.exit(1)
  })
}
