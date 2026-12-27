import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, projects } from '@/lib/data';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-ink-900 mb-4">展示が見つかりません</h1>
        <p className="text-ink-600 mb-8">指定された展示は存在しないか、削除されています。</p>
        <Link
          to="/exhibits"
          className="inline-flex items-center gap-2 text-blue-600 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          展示一覧に戻る
        </Link>
      </div>
    );
  }

  const related = projects
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Link
        to="/exhibits"
        className="inline-flex items-center gap-1.5 text-sm text-ink-600 hover:text-ink-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        展示一覧に戻る
      </Link>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs font-mono text-ink-400">No. {project.sortOrder}</span>
      </div>

      <h1 className="text-3xl font-bold text-ink-900 mb-6 border-b border-ink-200 pb-4">
        {project.title}
      </h1>

      <section className="mb-8">
        <h2 className="text-xl font-bold text-ink-900 mb-3">展示について</h2>
        <p className="text-ink-700 leading-relaxed">
          {project.longDescription || project.description}
        </p>
      </section>

      {project.features && project.features.length > 0 && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-ink-900 mb-3">見どころ</h2>
          <ul className="space-y-2">
            {project.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2 text-ink-700">
                <span className="text-ink-400 mt-1 flex-shrink-0">- </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.demoNote && (
        <section className="mb-8">
          <h2 className="text-xl font-bold text-ink-900 mb-3">会場での体験</h2>
          <p className="text-ink-700 leading-relaxed">{project.demoNote}</p>
        </section>
      )}

      {related.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-ink-900 mb-4 border-b border-ink-200 pb-2">
            その他の展示
          </h2>
          <div className="space-y-3">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/exhibits/${p.slug}`}
                className="block group hover:no-underline"
              >
                <div className="py-2 border-b border-ink-100">
                    <div className="font-bold text-ink-900 group-hover:text-blue-600">
                      {p.title}
                    </div>
                    <div className="text-sm text-ink-500 line-clamp-1">{p.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
