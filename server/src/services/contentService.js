import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';
import { marked } from 'marked';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = path.join(__dirname, '../../content/articles');

export async function getAllArticles() {
  try {
    const files = await fs.readdir(CONTENT_DIR);
    const mdFiles = files.filter(f => f.endsWith('.md'));

    const articles = await Promise.all(
      mdFiles.map(async filename => {
        const slug = filename.replace('.md', '');
        const article = await getArticleBySlug(slug);
        return article;
      })
    );

    // Sort by date descending
    return articles
      .filter(a => a !== null)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.error('Error reading articles:', error.message);
    return [];
  }
}

export async function getArticleBySlug(slug) {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.md`);
    const content = await fs.readFile(filePath, 'utf-8');
    const { data, content: markdown } = matter(content);

    return {
      slug,
      title: data.title || slug,
      date: data.date || new Date().toISOString(),
      category: data.category || 'General',
      summary: data.summary || '',
      author: data.author || 'Staff',
      tags: data.tags || [],
      image: data.image || null,
      content: marked(markdown),
      markdown,
    };
  } catch (error) {
    console.error(`Error reading article ${slug}:`, error.message);
    return null;
  }
}

export async function getArticlesByCategory(category) {
  const articles = await getAllArticles();
  return articles.filter(
    a => a.category?.toLowerCase() === category.toLowerCase()
  );
}

export async function getArticlesByTag(tag) {
  const articles = await getAllArticles();
  return articles.filter(
    a => a.tags?.some(t => t.toLowerCase() === tag.toLowerCase())
  );
}

export default {
  getAllArticles,
  getArticleBySlug,
  getArticlesByCategory,
  getArticlesByTag,
};
