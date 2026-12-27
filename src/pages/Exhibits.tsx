import { Link } from 'react-router-dom';
import { projects } from '@/lib/data';

export function Exhibits() {
  const sorted = [...projects].sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-ink-900 mb-6 border-b border-ink-200 pb-4">
        展示
      </h1>

      <p className="text-ink-700 leading-relaxed mb-8">
        ブースでゲームやAI、Webアプリなど様々な展示を行っています！
        各展示の詳細は各ページをご覧ください。
      </p>

      {sorted.length === 0 ? (
        <p className="text-ink-400 text-sm">該当する展示がありません。</p>
      ) : (
        <div className="space-y-8">
          {sorted.map((project) => (
            <Link
              key={project.id}
              to={`/exhibits/${project.slug}`}
              className="block group hover:no-underline"
            >
              <div className="pb-6 border-b border-ink-100">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-ink-400">No. {project.sortOrder}</span>
                  </div>
                  <h3 className="text-lg font-bold text-ink-900 group-hover:text-blue-600 mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm text-ink-600 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
