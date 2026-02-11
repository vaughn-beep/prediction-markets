import NodeCache from 'node-cache';
import polymarket from './polymarket.js';
import kalshi from './kalshi.js';

const cache = new NodeCache({ stdTTL: 30 }); // 30 second cache

export async function getAllMarkets(forceRefresh = false) {
  const cacheKey = 'all_markets';

  if (!forceRefresh) {
    const cached = cache.get(cacheKey);
    if (cached) return cached;
  }

  const [polymarketData, kalshiData] = await Promise.all([
    polymarket.fetchMarkets(),
    kalshi.fetchMarkets(),
  ]);

  const markets = [...polymarketData, ...kalshiData];

  // Sort by volume descending
  markets.sort((a, b) => (b.volume || 0) - (a.volume || 0));

  cache.set(cacheKey, markets);
  return markets;
}

export async function getMarketById(id) {
  const cacheKey = `market_${id}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  let market = null;

  if (id.startsWith('poly_')) {
    market = await polymarket.fetchMarketById(id.replace('poly_', ''));
  } else if (id.startsWith('kalshi_')) {
    market = await kalshi.fetchMarketById(id);
  } else {
    // Try both
    market = await polymarket.fetchMarketById(id);
    if (!market) {
      market = await kalshi.fetchMarketById(id);
    }
  }

  if (market) {
    cache.set(cacheKey, market);
  }

  return market;
}

export async function getTrendingMarkets(limit = 10) {
  const markets = await getAllMarkets();
  return markets.slice(0, limit);
}

export async function getMarketsByCategory(category) {
  const markets = await getAllMarkets();
  return markets.filter(
    m => m.category?.toLowerCase() === category.toLowerCase()
  );
}

export async function searchMarkets(query) {
  const markets = await getAllMarkets();
  const lowerQuery = query.toLowerCase();
  return markets.filter(
    m =>
      m.title?.toLowerCase().includes(lowerQuery) ||
      m.description?.toLowerCase().includes(lowerQuery)
  );
}

export async function getCategories() {
  const markets = await getAllMarkets();
  const categorySet = new Set();

  markets.forEach(m => {
    if (m.category) {
      categorySet.add(m.category);
    }
  });

  // Sort alphabetically, but put "General" last
  const categories = Array.from(categorySet).sort((a, b) => {
    if (a === 'General') return 1;
    if (b === 'General') return -1;
    return a.localeCompare(b);
  });

  return categories;
}

export default {
  getAllMarkets,
  getMarketById,
  getTrendingMarkets,
  getMarketsByCategory,
  searchMarkets,
  getCategories,
};
