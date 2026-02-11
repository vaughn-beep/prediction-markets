import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Markets API
export async function getMarkets(params = {}) {
  const response = await api.get('/markets', { params });
  return response.data;
}

export async function getMarketById(id) {
  const response = await api.get(`/markets/${id}`);
  return response.data;
}

export async function getTrendingMarkets(limit = 10) {
  const response = await api.get('/markets/trending', { params: { limit } });
  return response.data;
}

export async function getCategories() {
  const response = await api.get('/markets/categories');
  return response.data;
}

// News API
export async function getArticles(params = {}) {
  const response = await api.get('/news', { params });
  return response.data;
}

export async function getArticleBySlug(slug) {
  const response = await api.get(`/news/${slug}`);
  return response.data;
}

export default {
  getMarkets,
  getMarketById,
  getTrendingMarkets,
  getCategories,
  getArticles,
  getArticleBySlug,
};
