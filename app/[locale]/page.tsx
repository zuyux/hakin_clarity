'use client';

import Link from 'next/link'
import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('home');
  // Note: params will be available on client side through useParams if needed
  
  return (
    <div className="max-w-none">
      <div className="text-center py-16">
        <h1 className="text-6xl font-bold mb-6">{t('title')}</h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          {t('description')}
        </p>
        <div className="flex gap-4 justify-center">
          <Link 
            href="./ch00-00-introduction"
            className="bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-lg hover:opacity-80 transition-all no-underline font-medium"
          >
            {t('startReading')}
          </Link>
          <Link 
            href="./playground"
            className="border-2 border-black dark:border-white px-6 py-3 rounded-lg hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all no-underline font-medium"
          >
            {t('tryPlayground')}
          </Link>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">{t('features.comprehensive.title')}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('features.comprehensive.description')}
          </p>
        </div>
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">{t('features.practical.title')}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('features.practical.description')}
          </p>
        </div>
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-bold mb-2">{t('features.interactive.title')}</h3>
          <p className="text-gray-600 dark:text-gray-400">
            {t('features.interactive.description')}
          </p>
        </div>
      </div>
    </div>
  )
}
