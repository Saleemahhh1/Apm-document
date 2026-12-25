import fs from 'fs'
import path from 'path'
import { serialize } from 'next-mdx-remote/serialize'
import { MDXRemote } from 'next-mdx-remote'
import Layout from '../../components/Layout'

const publishedDocs = [
  'introduction',
  'governance',
  'ai-assistant',
  'market-lifecycle',
  'security-and-privacy',
  'contracts-and-deployment',
  'production-readiness',
  'v4-alignment-notes',
  'market-resolution-center-and-account-security'
]

export default function DocumentationPage({ source, title }) {
  return (
    <Layout>
      <article className="prose max-w-none">
        <h1>{title}</h1>
        <MDXRemote {...source} />
      </article>
    </Layout>
  )
}

export async function getStaticPaths() {
  return {
    paths: publishedDocs.map((slug) => ({ params: { slug } })),
    fallback: false
  }
}

export async function getStaticProps({ params }) {
  const slug = params.slug
  if (!publishedDocs.includes(slug)) {
    return { notFound: true }
  }

  const filePath = path.join(process.cwd(), 'docs', `${slug}.md`)
  const markdown = fs.readFileSync(filePath, 'utf8')
  const source = await serialize(markdown, {
    blockJS: true,
    blockDangerousJS: true
  })

  const title = slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')

  return { props: { source, title } }
}
