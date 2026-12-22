import {notFound} from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GuideDownloadCTA from '@/components/GuideDownloadCTA';
import {getMessages} from '@/i18n/messages';

import {locales, isSupportedLocale} from '@/i18n/config';

export function generateStaticParams() {
  return locales.map(locale => ({locale}));
}

export default async function ArticlesLayout({children, params}) {
  const {locale} = await params;
  if (!isSupportedLocale(locale)) notFound();
  const messages = getMessages(locale);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Header showFeatures={false} locale={locale} messages={messages}/>
      <main className="mx-auto max-w-5xl px-5 py-12 text-white md:py-16">
        {children}
        <div className="mt-14">
          <GuideDownloadCTA messages={messages}/>
        </div>
      </main>
      <Footer locale={locale} messages={messages}/>
    </div>
  );
}
