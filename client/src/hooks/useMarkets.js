import { useState, useEffect, useCallback } from 'react';
import { getMarkets, getTrendingMarkets, getMarketById } from '../services/api';

export function useMarkets(params = {}) {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMarkets = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getMarkets(params);
      setMarkets(data.markets || []);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchMarkets();
  }, [fetchMarkets]);

  return { markets, loading, error, refetch: fetchMarkets };
}

export function useTrendingMarkets(limit = 10) {
  const [markets, setMarkets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetch() {
      try {
        setLoading(true);
        const data = await getTrendingMarkets(limit);
        setMarkets(data.markets || []);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [limit]);

  return { markets, loading, error };
}

export function useMarket(id) {
  const [market, setMarket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetch() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getMarketById(id);
        setMarket(data.market);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, [id]);

  return { market, loading, error };
}

export function updateMarketPrices(markets, updates) {
  const updateMap = new Map(updates.map(u => [u.id, u]));
  return markets.map(market => {
    const update = updateMap.get(market.id);
    if (update) {
      return {
        ...market,
        outcomes: update.outcomes,
        volume: update.volume || market.volume,
      };
    }
    return market;
  });
}
