import { bushiArticles } from '@/lib/data';

export function Bushi() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-ink-900 mb-6 border-b border-ink-200 pb-4">
        部誌
      </h1>

      <a
        href="/bushi/book.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mb-8 flex items-center justify-between gap-4 rounded-lg border border-blue-200 bg-blue-50 px-5 py-4 text-blue-800 hover:border-blue-400 hover:bg-blue-100 hover:no-underline"
      >
        <span>
          <span className="block font-bold">部誌をPDFで読む</span>
          <span className="mt-1 block text-sm text-blue-700">全ページを新しいタブで開きます</span>
        </span>
        <span className="shrink-0 rounded border border-blue-300 bg-white px-3 py-1.5 text-sm font-medium">
          PDFを開く
        </span>
      </a>

      <p className="mb-6 text-ink-700">章立ては以下の通りです。</p>

      <div className="space-y-6">
        {bushiArticles.map((article) => (
          <section key={article.id} id={`bushi-${article.id}`} className="pb-4 border-b border-ink-100">
            <h2 className="text-lg font-bold text-ink-900 mb-1">{article.title}</h2>
            <div className="text-sm text-ink-500 mb-2">
              writer: <span className="font-medium">{article.writer}</span>
            </div>
            <p className="text-sm text-ink-600 leading-relaxed">{article.summary}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
