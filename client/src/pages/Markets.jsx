import { useState, useEffect, useCallback } from 'react';
import MarketList from '../components/MarketList';
import { useMarkets, updateMarketPrices } from '../hooks/useMarkets';
import useWebSocket from '../hooks/useWebSocket';
import { getCategories } from '../services/api';

function Markets() {
  const [filters, setFilters] = useState({
    category: '',
    source: '',
    search: '',
  });
  const [categories, setCategories] = useState([]);
  const { markets: initialMarkets, loading, error, refetch } = useMarkets(filters);
  const [markets, setMarkets] = useState([]);

  useEffect(() => {
    setMarkets(initialMarkets);
  }, [initialMarkets]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data.categories || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    }
    fetchCategories();
  }, []);

  const handleWebSocketMessage = useCallback((data) => {
    if (data.type === 'priceUpdate') {
      setMarkets(prev => updateMarketPrices(prev, data.updates));
    }
  }, []);

  const { connected } = useWebSocket(handleWebSocketMessage);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    refetch();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Markets</h1>
        <div className={`flex items-center gap-2 text-sm ${connected ? 'text-green-600' : 'text-gray-500'}`}>
          <span className={`w-2 h-2 rounded-full ${connected ? 'bg-green-500' : 'bg-gray-400'}`}></span>
          {connected ? 'Live' : 'Connecting...'}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <form onSubmit={handleSearchSubmit} className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search markets..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={filters.source}
            onChange={(e) => handleFilterChange('source', e.target.value)}
            className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">All Sources</option>
            <option value="polymarket">Polymarket</option>
            <option value="kalshi">Kalshi</option>
          </select>

          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>

      {/* Results count */}
      {!loading && markets.length > 0 && (
        <p className="text-sm text-gray-500 mb-4">
          Showing {markets.length} markets
        </p>
      )}

      {/* Market List */}
      <MarketList markets={markets} loading={loading} error={error} />
    </div>
  );
}

export default Markets;
