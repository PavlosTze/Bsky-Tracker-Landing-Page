export const articleLabels = {
  en: {
    nav: 'Articles', title: 'Bluesky Articles', all: 'All articles', read: 'Read article', share: 'Share on Bluesky',
    minutes: '{n} min read',
    description: 'Practical advice on finding your community, understanding follower changes, privacy and engagement on Bluesky.',
  },
  tr: {
    nav: 'Makaleler', title: 'Bluesky Makaleleri', all: 'Tüm makaleler', read: 'Makaleyi oku', share: 'Bluesky’de paylaş',
    minutes: '{n} dk okuma',
    description: 'Bluesky’de ilgi alanlarınıza uygun toplulukları bulun, takipçi sayınızdaki değişimleri yorumlayın, gizlilik ve etkileşim hakkında bilgi edinin.',
  },
  'pt-BR': {
    nav: 'Artigos', title: 'Artigos sobre o Bluesky', all: 'Todos os artigos', read: 'Ler artigo', share: 'Compartilhar no Bluesky',
    minutes: '{n} min de leitura',
    description: 'Dicas para encontrar sua comunidade, entender as mudanças no número de seguidores, cuidar da privacidade e avaliar o engajamento no Bluesky.',
  },
  ja: {
    nav: '記事', title: 'Blueskyの記事', all: '記事一覧', read: '記事を読む', share: 'Blueskyで共有',
    minutes: '読了時間 約{n}分',
    description: 'Blueskyで趣味の合う人を見つける方法や、フォロワーの増減、プライバシー、投稿への反応の見方を解説します。',
  },
};

const articles = [
  {
    slug: 'how-to-get-more-followers-bluesky',
    cover: '/articles/paper-plane.svg',
    published: '2026-12-23',
    minutes: 4,
    en: {
      title: 'How to Get More Followers on Bluesky Organically',
      description: 'What to put in your bio, where to find people who share your interests and how to turn a good reply into a reason to follow you.',
    },
    tr: {
      title: 'Bluesky’de takipçi sayınızı doğal yollarla nasıl artırırsınız?',
      description: 'Profilinize ne yazabilir, ortak ilgi alanlarınız olan insanları nerede bulabilirsiniz? İyi bir yanıtın nasıl takibe dönüşebileceğine bakalım.',
    },
    'pt-BR': {
      title: 'Como ganhar seguidores no Bluesky de forma orgânica',
      description: 'O que escrever na bio, onde encontrar gente com os mesmos interesses e como uma boa resposta pode render um novo seguidor.',
    },
    ja: {
      title: 'Blueskyで自然にフォロワーを増やすには',
      description: '自己紹介の書き方から、趣味の合う人の探し方、思わずプロフィールを開きたくなる返信の例まで紹介します。',
    },
  },
  {
    slug: 'why-am-i-losing-followers-bluesky',
    cover: '/articles/sailboat.svg',
    published: '2026-12-23',
    minutes: 3,
    en: {
      title: 'Why Am I Losing Followers on Bluesky?',
      description: 'A lower count can mean more people left, fewer people joined, or both. Here’s how to tell the difference.',
    },
    tr: {
      title: 'Bluesky’de takipçi sayım neden düşüyor?',
      description: 'Takipten çıkanlar mı arttı, yeni takipçiler mi azaldı? İkisi birden de olabilir. Aradaki farkı nasıl anlayacağınıza bakalım.',
    },
    'pt-BR': {
      title: 'Por que estou perdendo seguidores no Bluesky?',
      description: 'Mais gente deixou de seguir você ou chegaram menos seguidores novos? Veja como distinguir uma coisa da outra.',
    },
    ja: {
      title: 'Blueskyでフォロワーが減るのはなぜ？',
      description: 'フォローを解除する人が増えたのか、新しくフォローする人が減ったのか。数字を比べて見分ける方法を紹介します。',
    },
  },
  {
    slug: 'bluesky-privacy-explained',
    cover: '/articles/privacy.svg',
    published: '2026-12-23',
    minutes: 3,
    en: {
      title: 'What Is Public and Private on Bluesky?',
      description: 'Who can see your likes, bookmarks, follows and blocks? A quick way to check before you tap.',
    },
    tr: {
      title: 'Bluesky’de neler herkese açık, neler gizli?',
      description: 'Beğenilerinizi, yer imlerinizi, takip ettiğiniz ve engellediğiniz hesapları kimler görebilir?',
    },
    'pt-BR': {
      title: 'O que é público e o que é privado no Bluesky?',
      description: 'Veja quem pode descobrir o que você curtiu ou salvou e quais contas você segue ou bloqueou.',
    },
    ja: {
      title: 'Blueskyで公開される情報と非公開の情報は？',
      description: 'いいね、ブックマーク、フォロー、ブロック。どの操作が誰に見えるのか、一覧で確認できます。',
    },
  },
  {
    slug: 'bluesky-engagement-rate',
    cover: '/articles/engagement.svg',
    published: '2026-12-23',
    minutes: 3,
    en: {
      title: 'How to Calculate and Improve Your Bluesky Engagement Rate',
      description: 'Compare two posts, work out what a 6% engagement rate means and see when replies matter more than likes.',
    },
    tr: {
      title: 'Bluesky’de etkileşim oranı nasıl hesaplanır ve artırılır?',
      description: 'İki gönderiyi karşılaştırarak %6 etkileşim oranının ne anlattığını ve yanıtların ne zaman daha önemli olduğunu öğrenin.',
    },
    'pt-BR': {
      title: 'Como calcular e melhorar sua taxa de engajamento no Bluesky',
      description: 'Compare duas publicações, entenda o que significa uma taxa de 6% e veja quando as respostas importam mais que as curtidas.',
    },
    ja: {
      title: 'Blueskyのエンゲージメント率の計算方法と改善のコツ',
      description: '2つの投稿を比べながら、エンゲージメント率6%の意味と、いいねの数より返信に注目したい場面を紹介します。',
    },
  },
];

export function getArticles(locale) {
  return articles.map(({slug, cover, published, minutes, ...translations}) => ({
    slug, cover, published, minutes, ...translations[locale],
  }));
}
