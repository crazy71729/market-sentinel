require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function analyzeNews(newsItem) {
  const prompt = `
    你是一位專業的金融分析師。請閱讀以下新聞標題與簡介，並評估它對該領域市場的潛在影響。
    
    新聞標題：${newsItem.title}
    新聞內容：${newsItem.content}
    分類：${newsItem.category}

    請嚴格使用以下 JSON 格式回傳（不要包含 markdown 代碼塊，只回傳純 JSON）：
    {
      "sentiment": "Opportunity" 或 "Crisis" 或 "Neutral",
      "aiSuggestion": "一句話的操作建議或市場解讀 (不超過 30 字)",
      "impactScore": 影響力評分 (0到100的整數)
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        temperature: 0.2,
      }
    });

    const text = response.text;
    
    // 嘗試解析 JSON (移除可能的 markdown ```json 區塊)
    const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const result = JSON.parse(jsonStr);

    return {
      ...newsItem,
      sentiment: result.sentiment || 'Neutral',
      aiSuggestion: result.aiSuggestion || '需進一步觀察市場動態。',
      impactScore: result.impactScore || 50
    };
  } catch (error) {
    console.error('Gemini API Error for news:', newsItem.title, error.message);
    // 如果發生錯誤，回傳預設的 Neutral 狀態
    return {
      ...newsItem,
      sentiment: 'Neutral',
      aiSuggestion: 'AI 分析暫時無法使用。',
      impactScore: 50
    };
  }
}

async function analyzeNewsBatch(newsItems) {
  // 為了避免超出 API rate limit，可以選擇循序或限制並行數量
  // 這裡我們直接用 Promise.all 處理
  const analyzedNews = await Promise.all(
    newsItems.map(item => analyzeNews(item))
  );
  return analyzedNews;
}

module.exports = {
  analyzeNews,
  analyzeNewsBatch
};
