require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { fetchAllNews } = require('./services/rssFetcher');
const { analyzeNewsBatch } = require('./services/geminiAnalyzer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// 快取變數，避免每次請求都重新抓取與分析
let cachedNews = [];
let lastFetchTime = 0;
const CACHE_TTL = 15 * 60 * 1000; // 快取 15 分鐘

app.get('/api/news', async (req, res) => {
  try {
    const now = Date.now();
    
    // 若有快取且尚未過期，直接回傳
    if (cachedNews.length > 0 && (now - lastFetchTime) < CACHE_TTL) {
      console.log('Serving from cache...');
      return res.json(cachedNews);
    }

    console.log('Fetching fresh RSS news...');
    const rawNews = await fetchAllNews();
    
    console.log(`Analyzing ${rawNews.length} news items with Gemini...`);
    const analyzedNews = await analyzeNewsBatch(rawNews);
    
    // 更新快取
    cachedNews = analyzedNews;
    lastFetchTime = now;

    res.json(analyzedNews);
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
