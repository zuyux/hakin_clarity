'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const chapters = [
  { title: 'Foreword', href: '/foreword' },
  { title: 'Introduction', href: '/ch00-00-introduction' },
  {
    title: 'Getting started',
    href: '/ch01-00-getting-started',
    children: [
      { title: 'Installing Clarinet', href: '/ch01-01-installing-tools' },
      { title: 'Clarity basics', href: '/ch01-02-clarity-basics' },
    ],
  },
  {
    title: 'Types',
    href: '/ch02-00-types',
    children: [
      { title: 'Primitives', href: '/ch02-01-primitive-types' },
      { title: 'Sequences', href: '/ch02-02-sequence-types' },
      { title: 'Composites', href: '/ch02-03-composite-types' },
    ],
  },
  { title: 'Keywords', href: '/ch03-00-keywords' },
  {
    title: 'Storing data',
    href: '/ch04-00-storing-data',
    children: [
      { title: 'Constants', href: '/ch04-01-constants' },
      { title: 'Variables', href: '/ch04-02-variables' },
      { title: 'Maps', href: '/ch04-03-maps' },
    ],
  },
  {
    title: 'Functions',
    href: '/ch05-00-functions',
    children: [
      { title: 'Public functions', href: '/ch05-01-public-functions' },
      { title: 'Private functions', href: '/ch05-02-private-functions' },
      { title: 'Read-only functions', href: '/ch05-03-read-only-functions' },
    ],
  },
  {
    title: 'Control flow & error handling',
    href: '/ch06-00-control-flow',
    children: [
      { title: 'asserts!', href: '/ch06-01-asserts' },
      { title: 'try!', href: '/ch06-02-try' },
      { title: 'Unwrap flavours', href: '/ch06-03-unwrap-flavours' },
      { title: 'Response checking', href: '/ch06-04-response-checking' },
    ],
  },
  {
    title: 'Using Clarinet',
    href: '/ch07-00-using-clarinet',
    children: [
      { title: 'Creating a new project', href: '/ch07-01-creating-a-new-project' },
      { title: 'Writing your first contract', href: '/ch07-02-writing-your-first-contract' },
      { title: 'Interacting with your contract', href: '/ch07-03-interacting-with-your-contract' },
      { title: 'Testing your contract', href: '/ch07-04-testing-your-contract' },
    ],
  },
  {
    title: 'Practice projects',
    href: '/ch08-00-practice-projects',
    children: [
      { title: 'Time-locked wallet', href: '/ch08-01-time-locked-wallet' },
      { title: 'Smart claimant', href: '/ch08-02-smart-claimant' },
      { title: 'Multi-signature vault', href: '/ch08-03-multi-signature-vault' },
    ],
  },
  {
    title: 'Traits',
    href: '/ch09-00-traits',
    children: [
      { title: 'Defining traits', href: '/ch09-01-defining-traits' },
      { title: 'Implementing traits', href: '/ch09-02-implementing-traits' },
      { title: 'Passing traits as arguments', href: '/ch09-03-passing-traits' },
    ],
  },
  {
    title: 'Stacks Improvement Proposals (SIPs)',
    href: '/ch10-00-stacks-improvement-proposals',
    children: [
      { title: 'SIP009: NFTs or Non-Fungible Tokens', href: '/ch10-01-sip009-nft-standard' },
      { title: 'Creating a SIP009 NFT', href: '/ch10-02-creating-a-sip009-nft' },
      { title: 'SIP010: Fungible tokens', href: '/ch10-03-sip010-ft-standard' },
      { title: 'Creating a SIP010 fungible token', href: '/ch10-04-creating-a-sip010-ft' },
    ],
  },
  {
    title: 'Building a marketplace',
    href: '/ch11-00-building-a-marketplace',
    children: [
      { title: 'Setup', href: '/ch11-01-setup' },
      { title: 'Listing & cancelling', href: '/ch11-02-listing-and-cancelling' },
      { title: 'Fulfilling listings', href: '/ch11-03-fulfilling-listings' },
      { title: 'Unit tests', href: '/ch11-04-unit-tests' },
    ],
  },
  { title: 'Runtime cost analysis', href: '/ch12-00-runtime-cost-analysis' },
  {
    title: 'Best practices',
    href: '/ch13-00-best-practices',
    children: [
      { title: 'Coding style', href: '/ch13-01-coding-style' },
      { title: 'What to store on-chain', href: '/ch13-02-what-to-store-on-chain' },
      { title: 'Contract upgradability', href: '/ch13-03-contract-upgradability' },
    ],
  },
  { title: 'Links and resources', href: '/ch14-00-links-and-resources' },
]

export default function Sidebar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  return (
    <>
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-lg shadow-lg"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-white dark:bg-black border-r border-gray-200 dark:border-gray-800 overflow-y-auto z-50 transition-transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="p-4">
          <Link href={`/${locale}`} className="block mb-6">
            <h2 className="text-xl font-bold">hakin_clarity</h2>
          </Link>
          
          <nav>
            <ul className="space-y-1">
              {chapters.map((chapter) => (
                <li key={chapter.href}>
                  <Link
                    href={`/${locale}${chapter.href}`}
                    className="block py-2 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-900 text-sm font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {chapter.title}
                  </Link>
                  {chapter.children && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {chapter.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={`/${locale}${child.href}`}
                            className="block py-1 px-3 rounded hover:bg-gray-100 dark:hover:bg-gray-900 text-sm text-gray-600 dark:text-gray-400"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  )
}
