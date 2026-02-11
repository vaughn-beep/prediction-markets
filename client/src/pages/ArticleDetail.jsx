import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { getArticleBySlug } from '../services/api';

function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchArticle() {
      try {
        setLoading(true);
        const data = await getArticleBySlug(slug);
        setArticle(data.article);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-10 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-8"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The requested article could not be found.'}</p>
          <Link to="/news" className="btn btn-primary">
            Back to News
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link to="/news" className="text-primary-600 hover:text-primary-700">
          &larr; Back to News
        </Link>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm px-3 py-1 bg-primary-100 text-primary-800 rounded-full">
            {article.category}
          </span>
          <span className="text-sm text-gray-500">
            {format(new Date(article.date), 'MMMM d, yyyy')}
          </span>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {article.title}
        </h1>

        {article.summary && (
          <p className="text-xl text-gray-600 mb-4">
            {article.summary}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t">
          <span className="text-gray-600">By {article.author}</span>
          {article.tags && article.tags.length > 0 && (
            <div className="flex gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="text-sm text-gray-500">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <article
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t">
        <Link
          to="/news"
          className="text-primary-600 hover:text-primary-700 font-medium"
        >
          &larr; Back to all articles
        </Link>
      </footer>
    </div>
  );
}

export default ArticleDetail;
