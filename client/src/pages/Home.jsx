import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import MarketCard from '../components/MarketCard';
import NewsCard from '../components/NewsCard';
import { useTrendingMarkets, updateMarketPrices } from '../hooks/useMarkets';
import useWebSocket from '../hooks/useWebSocket';
import { getArticles } from '../services/api';

function Home() {
  const { markets: initialMarkets, loading: marketsLoading, error: marketsError } = useTrendingMarkets(6);
  const [markets, setMarkets] = useState([]);
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(true);

  useEffect(() => {
    setMarkets(initialMarkets);
  }, [initialMarkets]);

  const handleWebSocketMessage = useCallback((data) => {
    if (data.type === 'priceUpdate') {
      setMarkets(prev => updateMarketPrices(prev, data.updates));
    } else if (data.type === 'initial') {
      setMarkets(data.markets.slice(0, 6));
    }
  }, []);

  const { connected } = useWebSocket(handleWebSocketMessage);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const data = await getArticles({ limit: 3 });
        setArticles(data.articles || []);
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setArticlesLoading(false);
      }
    }
    fetchArticles();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">
              Real-Time Prediction Markets
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Track live odds from Polymarket and Kalshi. See what the market thinks
              will happen next.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/markets" className="btn btn-primary bg-white text-primary-700 hover:bg-gray-100">
                Browse Markets
              </Link>
              <Link to="/news" className="btn border border-white text-white hover:bg-primary-700">
                Read Analysis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Connection Status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className={`inline-flex items-center gap-2 text-sm ${connected ? 'text-green-600' : 'text-gray-500'}`}>
          <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-gray-400'}`}></span>
          {connected ? 'Live updates active' : 'Connecting...'}
        </div>
      </div>

      {/* Trending Markets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Trending Markets</h2>
          <Link to="/markets" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View all markets &rarr;
          </Link>
        </div>

        {marketsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-8 bg-gray-200 rounded w-1/3 mt-4"></div>
              </div>
            ))}
          </div>
        ) : marketsError ? (
          <div className="text-center py-8 text-red-600">
            Error loading markets. Please try again.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {markets.map(market => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>
        )}
      </section>

      {/* Latest News */}
      <section className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Latest Analysis</h2>
            <Link to="/news" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
              View all articles &rarr;
            </Link>
          </div>

          {articlesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-full"></div>
                </div>
              ))}
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {articles.map(article => (
                <NewsCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No articles available</p>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-primary-600">2</div>
            <div className="text-gray-600">Data Sources</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">Real-Time</div>
            <div className="text-gray-600">Price Updates</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-600">Free</div>
            <div className="text-gray-600">No Account Needed</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
