import axios from 'axios';

const POLYMARKET_API = 'https://clob.polymarket.com';
const GAMMA_API = 'https://gamma-api.polymarket.com';

export async function fetchPolymarketMarkets() {
  try {
    // Use Gamma API for market discovery
    const response = await axios.get(`${GAMMA_API}/markets`, {
      params: {
        limit: 50,
        active: true,
        closed: false,
      },
      timeout: 10000,
    });

    const markets = response.data || [];
    return markets.map(normalizePolymarketData);
  } catch (error) {
    console.error('Polymarket API error:', error.message);
    return [];
  }
}

export async function fetchPolymarketMarketById(id) {
  try {
    const response = await axios.get(`${GAMMA_API}/markets/${id}`, {
      timeout: 10000,
    });
    return normalizePolymarketData(response.data);
  } catch (error) {
    console.error(`Polymarket market ${id} error:`, error.message);
    return null;
  }
}

function normalizePolymarketData(market) {
  const outcomes = [];

  // Handle outcomes based on market structure
  if (market.outcomePrices) {
    try {
      const prices = JSON.parse(market.outcomePrices);
      const names = market.outcomes ? JSON.parse(market.outcomes) : ['Yes', 'No'];
      names.forEach((name, i) => {
        outcomes.push({
          name,
          price: parseFloat(prices[i]) || 0,
          change24h: 0, // Would need historical data
        });
      });
    } catch (e) {
      outcomes.push(
        { name: 'Yes', price: 0.5, change24h: 0 },
        { name: 'No', price: 0.5, change24h: 0 }
      );
    }
  } else {
    outcomes.push(
      { name: 'Yes', price: 0.5, change24h: 0 },
      { name: 'No', price: 0.5, change24h: 0 }
    );
  }

  return {
    id: `poly_${market.id || market.condition_id}`,
    source: 'polymarket',
    title: market.question || market.title || 'Unknown Market',
    description: market.description || '',
    category: market.category || 'General',
    endDate: market.end_date_iso || market.endDate || null,
    outcomes,
    volume: parseFloat(market.volume) || parseFloat(market.volumeNum) || 0,
    liquidity: parseFloat(market.liquidity) || parseFloat(market.liquidityNum) || 0,
    url: `https://polymarket.com/event/${market.slug || market.id}`,
    image: market.image || null,
  };
}

export default {
  fetchMarkets: fetchPolymarketMarkets,
  fetchMarketById: fetchPolymarketMarketById,
};
