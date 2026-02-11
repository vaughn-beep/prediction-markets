import { Link } from 'react-router-dom';
import { format } from 'date-fns';

function NewsCard({ article }) {
  return (
    <Link to={`/news/${article.slug}`} className="card block">
      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
      )}

      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs px-2 py-1 bg-primary-100 text-primary-800 rounded-full">
          {article.category}
        </span>
        <span className="text-xs text-gray-500">
          {format(new Date(article.date), 'MMM d, yyyy')}
        </span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
        {article.title}
      </h3>

      {article.summary && (
        <p className="text-sm text-gray-600 line-clamp-3">
          {article.summary}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-gray-500">By {article.author}</span>
        {article.tags && article.tags.length > 0 && (
          <div className="flex gap-1">
            {article.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs text-gray-400">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

export default NewsCard;
