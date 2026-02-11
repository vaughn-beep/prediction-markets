# Prediction Markets Aggregator

A React + Node.js website that aggregates real-time data from Polymarket and Kalshi prediction markets, with markdown-based news/analysis content.

## Features

- Real-time market data from Polymarket and Kalshi
- WebSocket-powered live price updates
- Filterable and searchable market list
- Price charts for individual markets
- Markdown-based news and analysis articles
- Responsive design with Tailwind CSS

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, Tailwind CSS |
| Backend | Node.js, Express |
| Real-time | WebSocket (ws library) |
| Content | Markdown files + gray-matter + marked |
| Caching | In-memory (node-cache) |
| HTTP Client | Axios |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository and install dependencies:

```bash
cd prediction-markets
npm run install:all
```

2. Start the development servers:

```bash
npm run dev
```

This starts both:
- Backend server: http://localhost:3001
- Frontend dev server: http://localhost:5173

## API Endpoints

### Markets

- `GET /api/markets` - List all markets (with optional filters)
  - Query params: `category`, `source`, `search`, `limit`
- `GET /api/markets/trending` - Top volume markets
- `GET /api/markets/categories` - List available categories
- `GET /api/markets/:id` - Single market details

### News

- `GET /api/news` - List all articles
  - Query params: `category`, `tag`, `limit`
- `GET /api/news/:slug` - Single article

### WebSocket

Connect to `ws://localhost:3001/ws` for real-time price updates.

Message types:
- `initial` - Initial market data on connection
- `priceUpdate` - Price change notifications

## Project Structure

```
prediction-markets/
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Route pages
│   │   ├── hooks/              # Custom React hooks
│   │   └── services/           # API client
│   └── ...
│
├── server/                     # Node.js backend
│   ├── src/
│   │   ├── routes/             # Express routes
│   │   ├── services/           # Business logic
│   │   └── websocket/          # WebSocket handler
│   └── content/articles/       # Markdown articles
│
└── README.md
```

## Adding Content

To add a news article, create a markdown file in `server/content/articles/`:

```markdown
---
title: "Your Article Title"
date: "2024-01-15"
category: "Analysis"
summary: "Brief summary of the article"
author: "Author Name"
tags: ["tag1", "tag2"]
---

Your markdown content here...
```

## License

MIT
