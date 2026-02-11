import { WebSocketServer } from 'ws';
import marketAggregator from '../services/marketAggregator.js';

let wss;
let previousPrices = new Map();
const UPDATE_INTERVAL = 10000; // 10 seconds

export function setupWebSocket(server) {
  wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('WebSocket client connected');

    // Send initial data
    sendInitialData(ws);

    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message);
        handleMessage(ws, data);
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      console.log('WebSocket client disconnected');
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });
  });

  // Start price polling
  startPricePolling();

  console.log('WebSocket server initialized');
}

async function sendInitialData(ws) {
  try {
    const markets = await marketAggregator.getAllMarkets();
    ws.send(JSON.stringify({
      type: 'initial',
      markets: markets.slice(0, 20),
      timestamp: new Date().toISOString(),
    }));
  } catch (error) {
    console.error('Error sending initial data:', error);
  }
}

function handleMessage(ws, data) {
  switch (data.type) {
    case 'subscribe':
      // Could implement per-market subscriptions
      ws.subscriptions = data.markets || [];
      break;
    case 'ping':
      ws.send(JSON.stringify({ type: 'pong' }));
      break;
    default:
      console.log('Unknown message type:', data.type);
  }
}

function startPricePolling() {
  setInterval(async () => {
    try {
      const markets = await marketAggregator.getAllMarkets(true); // Force refresh
      const updates = [];

      for (const market of markets) {
        const prevPrice = previousPrices.get(market.id);
        const currentPrice = market.outcomes?.[0]?.price;

        if (prevPrice !== undefined && prevPrice !== currentPrice) {
          updates.push({
            id: market.id,
            outcomes: market.outcomes,
            volume: market.volume,
            change: currentPrice - prevPrice,
          });
        }

        previousPrices.set(market.id, currentPrice);
      }

      if (updates.length > 0) {
        broadcast({
          type: 'priceUpdate',
          updates,
          timestamp: new Date().toISOString(),
        });
      }
    } catch (error) {
      console.error('Price polling error:', error);
    }
  }, UPDATE_INTERVAL);
}

function broadcast(data) {
  if (!wss) return;

  const message = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(message);
    }
  });
}

export function sendUpdate(data) {
  broadcast(data);
}

export default {
  setupWebSocket,
  sendUpdate,
};
