import axios from 'axios';

const KALSHI_API = 'https://api.elections.kalshi.com/v1';

export async function fetchKalshiMarkets() {
  try {
    const response = await axios.get(`${KALSHI_API}/markets`, {
      params: {
        limit: 50,
        status: 'open',
      },
      timeout: 10000,
    });

    const markets = response.data?.markets || [];
    return markets.map(normalizeKalshiData);
  } catch (error) {
    console.error('Kalshi API error:', error.message);
    // Try alternative endpoint structure
    try {
      const altResponse = await axios.get(`${KALSHI_API}/events`, {
        timeout: 10000,
      });
      const events = altResponse.data?.events || [];
      return events.flatMap(event =>
        (event.markets || []).map(market => normalizeKalshiData({ ...market, event }))
      );
    } catch (altError) {
      console.error('Kalshi alternative API error:', altError.message);
      return [];
    }
  }
}

export async function fetchKalshiMarketById(id) {
  try {
    const cleanId = id.replace('kalshi_', '');
    const response = await axios.get(`${KALSHI_API}/markets/${cleanId}`, {
      timeout: 10000,
    });
    return normalizeKalshiData(response.data?.market || response.data);
  } catch (error) {
    console.error(`Kalshi market ${id} error:`, error.message);
    return null;
  }
}

function normalizeKalshiData(market) {
  const yesPrice = market.yes_price || market.last_price || 0.5;
  const noPrice = market.no_price || (1 - yesPrice);

  return {
    id: `kalshi_${market.ticker || market.id}`,
    source: 'kalshi',
    title: market.title || market.subtitle || 'Unknown Market',
    description: market.rules_primary || market.description || '',
    category: market.category || market.event?.category || 'Elections',
    endDate: market.close_time || market.expiration_time || null,
    outcomes: [
      {
        name: 'Yes',
        price: parseFloat(yesPrice) / 100 || yesPrice,
        change24h: parseFloat(market.previous_yes_price)
          ? (yesPrice - market.previous_yes_price)
          : 0,
      },
      {
        name: 'No',
        price: parseFloat(noPrice) / 100 || noPrice,
        change24h: parseFloat(market.previous_no_price)
          ? (noPrice - market.previous_no_price)
          : 0,
      },
    ],
    volume: parseFloat(market.volume) || parseFloat(market.dollar_volume) || 0,
    liquidity: parseFloat(market.open_interest) || 0,
    url: `https://kalshi.com/markets/${market.ticker || market.id}`,
    image: market.image_url || null,
  };
}

export default {
  fetchMarkets: fetchKalshiMarkets,
  fetchMarketById: fetchKalshiMarketById,
};
