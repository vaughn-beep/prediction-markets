import { Router } from 'express';
import marketAggregator from '../services/marketAggregator.js';

const router = Router();

// GET /api/markets - List all markets
router.get('/', async (req, res) => {
  try {
    const { category, search, source, limit = 50 } = req.query;

    let markets = await marketAggregator.getAllMarkets();

    if (category) {
      markets = markets.filter(
        m => m.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (source) {
      markets = markets.filter(m => m.source === source);
    }

    if (search) {
      const lowerSearch = search.toLowerCase();
      markets = markets.filter(
        m =>
          m.title?.toLowerCase().includes(lowerSearch) ||
          m.description?.toLowerCase().includes(lowerSearch)
      );
    }

    markets = markets.slice(0, parseInt(limit, 10));

    res.json({
      markets,
      count: markets.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Markets endpoint error:', error);
    res.status(500).json({ error: 'Failed to fetch markets' });
  }
});

// GET /api/markets/trending - Top volume markets
router.get('/trending', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const markets = await marketAggregator.getTrendingMarkets(parseInt(limit, 10));
    res.json({ markets, timestamp: new Date().toISOString() });
  } catch (error) {
    console.error('Trending endpoint error:', error);
    res.status(500).json({ error: 'Failed to fetch trending markets' });
  }
});

// GET /api/markets/categories - List categories
router.get('/categories', async (req, res) => {
  try {
    const categories = await marketAggregator.getCategories();
    res.json({ categories });
  } catch (error) {
    console.error('Categories endpoint error:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// GET /api/markets/:id - Single market detail
router.get('/:id', async (req, res) => {
  try {
    const market = await marketAggregator.getMarketById(req.params.id);
    if (!market) {
      return res.status(404).json({ error: 'Market not found' });
    }
    res.json({ market });
  } catch (error) {
    console.error('Market detail error:', error);
    res.status(500).json({ error: 'Failed to fetch market' });
  }
});

export default router;
