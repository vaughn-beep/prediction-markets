import { Router } from 'express';
import contentService from '../services/contentService.js';

const router = Router();

// GET /api/news - List all articles
router.get('/', async (req, res) => {
  try {
    const { category, tag, limit = 20 } = req.query;

    let articles;

    if (category) {
      articles = await contentService.getArticlesByCategory(category);
    } else if (tag) {
      articles = await contentService.getArticlesByTag(tag);
    } else {
      articles = await contentService.getAllArticles();
    }

    // Don't include full content in list view
    const summaries = articles.slice(0, parseInt(limit, 10)).map(a => ({
      slug: a.slug,
      title: a.title,
      date: a.date,
      category: a.category,
      summary: a.summary,
      author: a.author,
      tags: a.tags,
      image: a.image,
    }));

    res.json({
      articles: summaries,
      count: summaries.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('News endpoint error:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// GET /api/news/:slug - Single article
router.get('/:slug', async (req, res) => {
  try {
    const article = await contentService.getArticleBySlug(req.params.slug);
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }
    res.json({ article });
  } catch (error) {
    console.error('Article detail error:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

export default router;
