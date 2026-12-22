import Link from 'next/link';
import {ArrowRight} from 'lucide-react';
import {articleLabels, getArticles} from '../data/articles';

export default function ArticleCards({locale}) {
  const labels = articleLabels[locale];
  const items = getArticles(locale);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map(article => (
        <Link key={article.slug} href={`/${locale}/articles/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/20 bg-white/10 transition hover:bg-white/15">
          <img src={article.cover} width="960" height="360" alt="" loading="lazy" className="w-full"/>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="mb-3 text-lg font-bold text-white">{article.title}</h3>
            <p className="mb-6 text-white/80">{article.description}</p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 text-sm text-blue-200">
              <span className="flex items-center gap-2 font-semibold">{labels.read} <ArrowRight size={16}/></span>
              <span>{labels.minutes.replace('{n}', article.minutes)}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
