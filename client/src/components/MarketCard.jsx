import { Link } from 'react-router-dom';
import { format } from 'date-fns';

function MarketCard({ market }) {
  const yesOutcome = market.outcomes?.find(o => o.name === 'Yes') || market.outcomes?.[0];
  const yesPrice = yesOutcome?.price || 0;
  const pricePercent = (yesPrice * 100).toFixed(1);
  const change = yesOutcome?.change24h || 0;

  const formatVolume = (vol) => {
    if (!vol) return '$0';
    if (vol >= 1000000) return `$${(vol / 1000000).toFixed(1)}M`;
    if (vol >= 1000) return `$${(vol / 1000).toFixed(1)}K`;
    return `$${vol.toFixed(0)}`;
  };

  const sourceColors = {
    polymarket: 'bg-purple-100 text-purple-800',
    kalshi: 'bg-blue-100 text-blue-800',
  };

  return (
    <Link to={`/markets/${market.id}`} className="card block">
      <div className="flex justify-between items-start mb-3">
        <span className={`text-xs px-2 py-1 rounded-full ${sourceColors[market.source] || 'bg-gray-100'}`}>
          {market.source}
        </span>
        <span className="text-xs text-gray-500">{market.category}</span>
      </div>

      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
        {market.title}
      </h3>

      <div className="flex items-center justify-between mt-4">
        <div>
          <div className="text-2xl font-bold text-primary-600">
            {pricePercent}%
          </div>
          <div className="text-xs text-gray-500">Yes probability</div>
        </div>

        <div className="text-right">
          {change !== 0 && (
            <div className={`text-sm font-medium ${change > 0 ? 'price-up' : 'price-down'}`}>
              {change > 0 ? '+' : ''}{(change * 100).toFixed(1)}%
            </div>
          )}
          <div className="text-sm text-gray-600">
            Vol: {formatVolume(market.volume)}
          </div>
        </div>
      </div>

      {market.endDate && (
        <div className="mt-3 pt-3 border-t text-xs text-gray-500">
          Ends: {format(new Date(market.endDate), 'MMM d, yyyy')}
        </div>
      )}
    </Link>
  );
}

export default MarketCard;
