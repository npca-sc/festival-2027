import { Link, useSearchParams } from 'react-router-dom';
import { bushiArticles, events, projects } from '@/lib/data';

type SearchEntry = {
  title: string;
  description: string;
  category: string;
  to: string;
  anchor?: string;
  content: string;
};

const searchEntries: SearchEntry[] = [
  {
    title: 'サイト共通情報',
    description: 'ヘッダー、ナビゲーション、フッターに表示される案内です。',
    category: 'サイト案内',
    to: '/',
    content: '灘校パソコン研究部 2027年度文化祭特設サイト ロゴ NPCA ステージ企画 場所 展示 部誌 NPCA公式サイト Twitter 文化祭公式サイト © 2027 灘校パソコン研究部',
  },
  {
    title: 'ページが見つかりません',
    description: 'アドレスが変更されたか、ページが存在しない可能性があります。',
    category: 'エラー案内',
    to: '/not-found',
    content: '404 ページが見つかりません アドレスが変更されたか、ページが存在しない可能性があります。トップページへ戻る',
  },
  {
    title: '文化祭用サイト',
    description: '灘校パソコン研究部の文化祭特設サイトです。展示、パソコン解体やハッキング実演などの企画、場所、部誌をご案内します。',
    category: 'ホーム',
    to: '/',
    content: '2026年度 文化祭 灘校 パソコン研究部 About Information こちらのサイトは、灘校パソコン研究部の2026年度文化祭用に特設されたサイトです。ステージ企画 PC研究部室で行われるパソコン解体やハッキング実演などのイベントに関するお知らせです。場所 校内の地図とパソコン部の展示場所が載っています。展示 PC研究部室にあるパソコン部の展示作品を紹介します。部誌 部員が書いた部誌の完全版を載せています。',
  },
  {
    title: '展示一覧',
    description: 'ゲームやAI、Webアプリなど、PC研究部室で行う展示作品を紹介します。',
    category: '展示',
    to: '/exhibits',
    content: '展示 ブースでゲームやAI、Webアプリなど様々な展示を行っています！各展示の詳細は各ページをご覧ください。展示一覧に戻る',
  },
  {
    title: '場所・アクセス',
    description: '展示会場は高校棟2階のH3-2教室です。魚崎駅・住吉駅からのアクセスや校内地図、開催時間を掲載しています。',
    category: '場所',
    to: '/navigation',
    content: '場所 パソコン部の展示はH3-2教室で行われています。展示配置図 PC研究部室内の展示配置です。各図形にカーソルを合わせると展示名が表示され、クリックすると詳細ページに移動します。校舎2階 PC研究部室 受付 出口 黒板 クリックで詳細 地図 灘校 地図 パソコン研究部ブースは高校棟の二階、H3-2教室にあります。正門からスロープを登って、そのまま職員室前を通り、左に曲がると右手に見えます。アクセス 阪神本線「魚崎駅」より徒歩約5分 JR「住吉駅」より徒歩約15分 六甲ライナー「魚崎駅」より徒歩約5分 開催時間 1日目 11月3日(祝) 9:00 16:00 2日目 11月4日(日) PC研究部室は校舎2階でお待ちしています。',
  },
  {
    title: 'ステージ企画',
    description: 'PC研究部室でパソコン解体やハッキング実演などを行います。',
    category: 'ステージ企画',
    to: '/event',
    content: 'ステージ企画 PC研究部室でパソコン解体やハッキング実演、大会などを行います！',
  },
  {
    title: '部誌',
    description: '部員が書いた部誌の章立てとPDFを掲載しています。',
    category: '部誌',
    to: '/bushi',
    content: '部誌 部誌をPDFで読む 全ページを新しいタブで開きます PDFを開く 章立ては以下の通りです。',
  },
  ...projects.map((project) => ({
    title: project.title,
    description: project.description,
    category: '展示',
    to: `/exhibits/${project.slug}`,
    content: [
      '展示について 見どころ 会場での体験 その他の展示 展示一覧に戻る',
      project.title,
      `No. ${project.sortOrder}`,
      project.description,
      project.longDescription,
      ...(project.features ?? []),
      project.demoNote,
      ...projects.filter((other) => other.id !== project.id).slice(0, 3).map((other) => `${other.title} ${other.description}`),
    ].filter(Boolean).join(' '),
  })),
  ...events.map((event) => ({
    title: event.title,
    description: event.description,
    category: 'ステージ企画',
    to: '/event',
    anchor: `event-${event.id}`,
    content: `ステージ企画 ${event.title} ${event.date} ${event.time} ${event.location} 担当 ${event.grade} ${event.description}`,
  })),
  ...bushiArticles.map((article) => ({
    title: article.title,
    description: article.summary,
    category: '部誌',
    to: '/bushi',
    anchor: `bushi-${article.id}`,
    content: `${article.title} writer ${article.writer} ${article.summary}`,
  })),
];

export function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() ?? '';
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = terms.length === 0
    ? []
    : searchEntries.filter((entry) => {
      const searchableText = `${entry.title} ${entry.description} ${entry.content}`.toLowerCase();
      return terms.every((term) => searchableText.includes(term));
    });

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-ink-900 mb-6 border-b border-ink-200 pb-4">
        検索結果
      </h1>

      {!query ? (
        <p className="text-ink-600">ヘッダーの検索欄にキーワードを入力してください。</p>
      ) : (
        <>
          <p className="text-sm text-ink-600 mb-6" aria-live="polite">
            「{query}」の検索結果: {results.length}件
          </p>
          {results.length > 0 ? (
            <ul className="space-y-5">
              {results.map((result, index) => (
                <li key={`${result.to}-${result.title}-${index}`} className="border-b border-ink-100 pb-5">
                  <span className="text-xs text-ink-500">{result.category}</span>
                  <h2 className="text-lg font-bold text-ink-900">
                    <Link
                      to={{
                        pathname: result.to,
                        search: `?highlight=${encodeURIComponent(query)}`,
                        hash: result.anchor ? `#${result.anchor}` : '',
                      }}
                      className="hover:text-blue-600"
                    >
                      {result.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">{result.description}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-ink-600">該当するページは見つかりませんでした。別のキーワードで検索してください。</p>
          )}
        </>
      )}
    </main>
  );
}
