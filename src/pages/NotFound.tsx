import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20 text-center">
      <p className="mb-3 text-sm font-mono text-ink-400">404</p>
      <h1 className="mb-4 text-3xl font-bold text-ink-900">ページが見つかりません</h1>
      <p className="mb-8 text-ink-600">
        アドレスが変更されたか、ページが存在しない可能性があります。
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-md bg-ink-900 px-4 py-2 font-medium text-white hover:bg-ink-800 hover:no-underline"
      >
        <ArrowLeft className="h-4 w-4" />
        トップページへ戻る
      </Link>
    </main>
  );
}
