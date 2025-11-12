import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { locales, getMessages, type Locale } from '@/i18n';

const inter = Inter({ subsets: ["latin"] });

type Props = {
  params: { locale: string };
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  
  // Load messages directly
  const locale = params.locale as Locale;
  const messages = await getMessages(locale);
  
  return {
    title: messages.metadata.title,
    description: messages.metadata.description,
  };
}

export default async function RootLayout(props: Readonly<{
  children: React.ReactNode;
  params: { locale: string };
}>) {
  const params = await props.params;
  const { children } = props;
  
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(params.locale as any)) {
    notFound();
  }

  const messages = await getMessages(params.locale as Locale);

  return (
    <html lang={params.locale} suppressHydrationWarning>
      <body className={inter.className}>
        <NextIntlClientProvider locale={params.locale} messages={messages}>
          <ThemeProvider>
            <div className="flex min-h-screen">
              <Sidebar />
              <div className="flex-1 flex flex-col">
                <Header />
                <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
                  {children}
                </main>
              </div>
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
