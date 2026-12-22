import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import {getAlternates, isSupportedLocale, ogLocales} from '@/i18n/config';
import {getArticles, articleLabels} from '@/data/articles';
import {siteName, siteUrl} from '@/layout/metadata';
const bodies = {
  'en': {
    'how-to-get-more-followers-bluesky': () => import('@/articles/GrowFollowers'),
    'why-am-i-losing-followers-bluesky': () => import('@/articles/LosingFollowers'),
    'bluesky-privacy-explained': () => import('@/articles/Privacy'),
    'bluesky-engagement-rate': () => import('@/articles/Engagement'),
  },
  'tr': {
    'how-to-get-more-followers-bluesky': () => import('@/articles/tr/GrowFollowers'),
    'why-am-i-losing-followers-bluesky': () => import('@/articles/tr/LosingFollowers'),
    'bluesky-privacy-explained': () => import('@/articles/tr/Privacy'),
    'bluesky-engagement-rate': () => import('@/articles/tr/Engagement'),
  },
  'pt-BR': {
    'how-to-get-more-followers-bluesky': () => import('@/articles/pt-BR/GrowFollowers'),
    'why-am-i-losing-followers-bluesky': () => import('@/articles/pt-BR/LosingFollowers'),
    'bluesky-privacy-explained': () => import('@/articles/pt-BR/Privacy'),
    'bluesky-engagement-rate': () => import('@/articles/pt-BR/Engagement'),
  },
  'ja': {
    'how-to-get-more-followers-bluesky': () => import('@/articles/ja/GrowFollowers'),
    'why-am-i-losing-followers-bluesky': () => import('@/articles/ja/LosingFollowers'),
    'bluesky-privacy-explained': () => import('@/articles/ja/Privacy'),
    'bluesky-engagement-rate': () => import('@/articles/ja/Engagement'),
  },
};

export function generateStaticParams({params: {locale}}) {
  return getArticles(locale).map(({slug}) => ({slug}));
}

function getArticle({locale, slug}) {
  if (!isSupportedLocale(locale)) notFound();
  const article = getArticles(locale).find(item => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({params}) {
  const {locale} = await params;
  const {slug, title, description, published} = getArticle(await params);
  const url = `/${locale}/articles/${slug}`;
  return {
    title,
    description,
    alternates: {canonical: url, languages: getAlternates(`/articles/${slug}`)},
    openGraph: {
      type: 'article', title, description, url, siteName, locale: ogLocales[locale],
      publishedTime: published, images: ['/banner.png'],
    },
    twitter: {card: 'summary_large_image', title, description, images: ['/banner.png']},
  };
}

export default async function ArticlePage({params}) {
  const {locale} = await params;
  const {slug, title, description, cover, published, minutes} = getArticle(await params);
  const {default: Body} = await bodies[locale][slug]();
  const labels = articleLabels[locale];
  const articles = getArticles(locale);
  const related = articles.filter(item => item.slug !== slug);
  const url = `${siteUrl}/${locale}/articles/${slug}`;
  const publisher = {'@type': 'Organization', name: siteName, url: siteUrl};
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title, description, url, inLanguage: locale,
    datePublished: published, image: siteUrl + cover,
    author: publisher, publisher,
  };

  return (
    <div className="mx-auto max-w-3xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
      <Link href={`/${locale}/articles`} className="inline-flex items-center gap-2 text-blue-200 hover:underline">
        <ArrowLeft size={16}/> {labels.all}
      </Link>
      <article>
        <h1 className="mb-5 mt-7 text-2xl font-bold text-white">{title}</h1>
        <p className="mb-8 text-sm text-blue-100">
          {siteName} · <time dateTime={published}>{new Date(published).toLocaleDateString(locale, {dateStyle: 'long', timeZone: 'UTC'})}</time> · <span className="whitespace-nowrap">{labels.minutes.replace('{n}', minutes)}</span>
        </p>
        <img src={cover} width="960" height="360" alt="" className="mb-10 w-full rounded-2xl"/>
        <div className="text-lg leading-relaxed text-slate-100 [&_p]:mb-5 [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:!text-2xl [&_h2]:font-bold [&_a]:text-blue-200 [&_a]:underline [&_a]:underline-offset-4 [&_blockquote]:my-7 [&_blockquote]:border-l-4 [&_blockquote]:border-blue-300 [&_blockquote]:bg-white/10 [&_blockquote]:p-5 [&_table]:my-6 [&_table]:w-full [&_table]:bg-white/10 [&_table]:text-center [&_table]:text-sm sm:[&_table]:text-base [&_caption]:pb-3 [&_tr]:border-b [&_tr]:border-white/20 [&_th]:py-3 [&_td]:py-3 [&_td]:px-1 [&_th]:px-1 [&_table]:break-words">
          <Body/>
        </div>
      </article>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/20 pt-6">
        <a href={`https://bsky.app/intent/compose?text=${encodeURIComponent(title + ' ' + url)}`} target="_blank" rel="noopener noreferrer"
           className="rounded-lg bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-700">{labels.share}</a>
        {related.map(item => <Link key={item.slug} href={`/${locale}/articles/${item.slug}`} className="inline-flex items-center gap-2 text-blue-200 hover:underline">
          {item.title} <ArrowRight size={16} className="shrink-0"/>
        </Link>)}
      </div>
    </div>
  );
}
