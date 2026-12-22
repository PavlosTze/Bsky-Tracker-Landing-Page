import {notFound} from 'next/navigation';
import ArticleCards from '@/components/ArticleCards';
import {articleLabels} from '@/data/articles';
import {getAlternates, isSupportedLocale, ogLocales} from '@/i18n/config';

export async function generateMetadata({params}) {
  const {locale} = await params;
  if (!isSupportedLocale(locale)) notFound();
  const {title, description} = articleLabels[locale];
  const url = `/${locale}/articles`;
  return {
    title, description,
    alternates: {canonical: url, languages: getAlternates('/articles')},
    openGraph: {title, description, url, type: 'website', locale: ogLocales[locale], images: ['/banner.png']},
    twitter: {card: 'summary_large_image', title, description, images: ['/banner.png']},
  };
}

export default async function ArticlesPage({params}) {
  const {locale} = await params;
  if (!isSupportedLocale(locale)) notFound();
  const {title, description} = articleLabels[locale];
  return (
    <>
      <h1 className="text-center text-2xl font-bold">{title}</h1>
      <p className="mx-auto mb-10 mt-4 max-w-xl text-center text-lg text-white/80">{description}</p>
      <ArticleCards locale={locale}/>
    </>
  );
}
