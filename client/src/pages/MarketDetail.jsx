import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { useMarket } from '../hooks/useMarkets';
import PriceChart from '../components/PriceChart';

function MarketDetail() {
  const { id } = useParams();
  const { market, loading, error } = useMarket(id);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="h-64 bg-gray-200 rounded mb-8"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (error || !market) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Market Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The requested market could not be found.'}</p>
          <Link to="/markets" className="btn btn-primary">
            Back to Markets
          </Link>
        </div>
      </div>
    );
  }

  const yesOutcome = market.outcomes?.find(o => o.name === 'Yes') || market.outcomes?.[0];
  const noOutcome = market.outcomes?.find(o => o.name === 'No') || market.outcomes?.[1];

  const formatVolume = (vol) => {
    if (!vol) return '$0';
    if (vol >= 1000000) return `$${(vol / 1000000).toFixed(2)}M`;
    if (vol >= 1000) return `$${(vol / 1000).toFixed(2)}K`;
    return `$${vol.toFixed(2)}`;
  };

  const sourceColors = {
    polymarket: 'bg-purple-100 text-purple-800',
    kalshi: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <Link to="/markets" className="text-primary-600 hover:text-primary-700">
          &larr; Back to Markets
        </Link>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-sm px-3 py-1 rounded-full ${sourceColors[market.source] || 'bg-gray-100'}`}>
            {market.source}
          </span>
          <span className="text-sm text-gray-500">{market.category}</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {market.title}
        </h1>

        {market.endDate && (
          <p className="text-gray-600">
            Resolution: {format(new Date(market.endDate), 'MMMM d, yyyy')}
          </p>
        )}
      </div>

      {/* Price Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-green-50 rounded-lg p-6 text-center">
          <div className="text-sm text-green-700 mb-2">Yes</div>
          <div className="text-4xl font-bold text-green-600">
            {((yesOutcome?.price || 0) * 100).toFixed(1)}%
          </div>
          {yesOutcome?.change24h !== 0 && (
            <div className={`text-sm mt-2 ${yesOutcome?.change24h > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {yesOutcome?.change24h > 0 ? '+' : ''}{(yesOutcome?.change24h * 100).toFixed(1)}% 24h
            </div>
          )}
        </div>

        <div className="bg-red-50 rounded-lg p-6 text-center">
          <div className="text-sm text-red-700 mb-2">No</div>
          <div className="text-4xl font-bold text-red-600">
            {((noOutcome?.price || 0) * 100).toFixed(1)}%
          </div>
          {noOutcome?.change24h !== 0 && (
            <div className={`text-sm mt-2 ${noOutcome?.change24h > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {noOutcome?.change24h > 0 ? '+' : ''}{(noOutcome?.change24h * 100).toFixed(1)}% 24h
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="mb-8">
        <PriceChart />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">Volume</div>
          <div className="text-xl font-semibold">{formatVolume(market.volume)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">Liquidity</div>
          <div className="text-xl font-semibold">{formatVolume(market.liquidity)}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">Source</div>
          <div className="text-xl font-semibold capitalize">{market.source}</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-sm text-gray-500">Category</div>
          <div className="text-xl font-semibold">{market.category}</div>
        </div>
      </div>

      {/* Description */}
      {market.description && (
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">Description</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{market.description}</p>
        </div>
      )}

      {/* External Link */}
      {market.url && (
        <div className="text-center">
          <a
            href={market.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary inline-flex items-center gap-2"
          >
            Trade on {market.source}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
}

export default MarketDetail;
