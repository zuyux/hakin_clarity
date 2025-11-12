'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Search from './Search'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'en';

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-lg font-semibold hidden md:block">hakin_clarity</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <LanguageSwitcher />
          
          {/* Theme Toggle */}
          <ThemeToggle />
          
          {/* Search */}
          <Search />

          {/* Playground link */}
          <Link
            href={`/${locale}/playground`}
            className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded hover:opacity-80 transition-all text-sm font-medium"
          >
            Playground
          </Link>
        </div>
      </div>
    </header>
  )
}
