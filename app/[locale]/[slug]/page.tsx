import { notFound } from 'next/navigation'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import Link from 'next/link'

const contentDir = path.join(process.cwd(), 'src')

// Get all valid slugs for static generation
export async function generateStaticParams() {
  const files = fs.readdirSync(contentDir)
  const mdFiles = files.filter((file) => file.endsWith('.md'))
  
  return mdFiles.map((file) => ({
    slug: file.replace('.md', ''),
  }))
}

// Get content for a specific slug
async function getContent(slug: string) {
  try {
    const filePath = path.join(contentDir, `${slug}.md`)
    const fileContent = fs.readFileSync(filePath, 'utf8')
    const { content, data } = matter(fileContent)
    
    return {
      content,
      frontmatter: data,
    }
  } catch {
    return null
  }
}

// Get navigation links (prev/next)
function getNavigationLinks(slug: string) {
  const allChapters = [
    'foreword',
    'ch00-00-introduction',
    'ch01-00-getting-started',
    'ch01-01-installing-tools',
    'ch01-02-clarity-basics',
    'ch02-00-types',
    'ch02-01-primitive-types',
    'ch02-02-sequence-types',
    'ch02-03-composite-types',
    'ch03-00-keywords',
    'ch04-00-storing-data',
    'ch04-01-constants',
    'ch04-02-variables',
    'ch04-03-maps',
    'ch05-00-functions',
    'ch05-01-public-functions',
    'ch05-02-private-functions',
    'ch05-03-read-only-functions',
    'ch06-00-control-flow',
    'ch06-01-asserts',
    'ch06-02-try',
    'ch06-03-unwrap-flavours',
    'ch06-04-response-checking',
    'ch07-00-using-clarinet',
    'ch07-01-creating-a-new-project',
    'ch07-02-writing-your-first-contract',
    'ch07-03-interacting-with-your-contract',
    'ch07-04-testing-your-contract',
    'ch08-00-practice-projects',
    'ch08-01-time-locked-wallet',
    'ch08-02-smart-claimant',
    'ch08-03-multi-signature-vault',
    'ch09-00-traits',
    'ch09-01-defining-traits',
    'ch09-02-implementing-traits',
    'ch09-03-passing-traits',
    'ch10-00-stacks-improvement-proposals',
    'ch10-01-sip009-nft-standard',
    'ch10-02-creating-a-sip009-nft',
    'ch10-03-sip010-ft-standard',
    'ch10-04-creating-a-sip010-ft',
    'ch11-00-building-a-marketplace',
    'ch11-01-setup',
    'ch11-02-listing-and-cancelling',
    'ch11-03-fulfilling-listings',
    'ch11-04-unit-tests',
    'ch12-00-runtime-cost-analysis',
    'ch13-00-best-practices',
    'ch13-01-coding-style',
    'ch13-02-what-to-store-on-chain',
    'ch13-03-contract-upgradability',
    'ch14-00-links-and-resources',
  ]
  
  const currentIndex = allChapters.indexOf(slug)
  
  return {
    prev: currentIndex > 0 ? allChapters[currentIndex - 1] : null,
    next: currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null,
  }
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = await getContent(slug)
  
  if (!data) {
    notFound()
  }
  
  const { prev, next } = getNavigationLinks(slug)
  
  return (
    <div className="min-h-screen">
      <article className="prose max-w-none">
        <MDXRemote
          source={data.content}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeHighlight],
            },
          }}
        />
      </article>
      
      <div className="mt-16 flex justify-between items-center border-t border-gray-200 dark:border-gray-800 pt-8">
        {prev ? (
          <Link 
            href={`/${prev}`} 
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors no-underline font-medium"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Previous</span>
          </Link>
        ) : (
          <div />
        )}
        
        {next ? (
          <Link 
            href={`/${next}`} 
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors no-underline font-medium"
          >
            <span>Next</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  )
}
