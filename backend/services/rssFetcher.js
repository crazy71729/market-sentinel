const Parser = require('rss-parser');
const parser = new Parser();

const RSS_FEEDS = {
  Taiwan: 'https://tw.news.yahoo.com/rss/finance', // 台灣財經新聞
  US: 'https://finance.yahoo.com/news/rssindex',   // 美股新聞
  Crypto: 'https://cointelegraph.com/rss',         // Crypto 新聞
  Futures: 'https://www.investing.com/rss/news_2.rss' // 期貨/大宗商品新聞 (或共用其他)
};

// 隨機產生一個短ID
const generateId = () => Math.random().toString(36).substr(2, 9);

async function fetchNewsByCategory(category) {
  const feedUrl = RSS_FEEDS[category];
  if (!feedUrl) return [];

  try {
    const feed = await parser.parseURL(feedUrl);
    // 只取前 3 筆最新新聞，避免 API 請求過多
    return feed.items.slice(0, 3).map(item => ({
      id: generateId(),
      title: item.title,
      content: item.contentSnippet || item.content || item.title,
      category: category,
      timestamp: item.isoDate || item.pubDate || new Date().toISOString(),
      link: item.link
    }));
  } catch (error) {
    console.error(`Error fetching RSS for ${category}:`, error.message);
    return [];
  }
}

async function fetchAllNews() {
  const categories = Object.keys(RSS_FEEDS);
  let allNews = [];
  
  for (const category of categories) {
    const news = await fetchNewsByCategory(category);
    allNews = allNews.concat(news);
  }
  
  // 依時間排序 (最新在前)
  return allNews.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

module.exports = {
  fetchNewsByCategory,
  fetchAllNews
};
