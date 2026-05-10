export interface NewsItem {
  id: string;
  title: string;
  content: string;
  category: 'Taiwan' | 'US' | 'Crypto' | 'Futures';
  timestamp: string;
  sentiment: 'Opportunity' | 'Crisis' | 'Neutral';
  aiSuggestion: string;
  impactScore: number; // 0-100
}

export const mockNews: NewsItem[] = [
  {
    id: '1',
    title: '台積電法說會優於預期，Q3財測驚艷',
    content: '台積電今日下午舉行法說會，公佈第二季財報優於市場預期，並上修第三季營收展望，主要受惠於AI晶片強勁需求。',
    category: 'Taiwan',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    sentiment: 'Opportunity',
    aiSuggestion: 'AI 供應鏈短期動能強勁，可考慮增持相關半導體設備及封測概念股。',
    impactScore: 85
  },
  {
    id: '2',
    title: '聯準會官員放鷹，美股三大指數重挫',
    content: '多位聯準會官員昨日發言偏向鷹派，暗示降息時程可能延後。市場擔憂高利率將維持更長時間，科技股領跌。',
    category: 'US',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    sentiment: 'Crisis',
    aiSuggestion: '高估值科技股短期承壓，建議適度減碼或增加避險部位，關注防禦性類股。',
    impactScore: 78
  },
  {
    id: '3',
    title: '比特幣現貨 ETF 獲批後首次面臨大額淨流出',
    content: '根據最新數據，多檔比特幣現貨 ETF 昨日出現自上市以來的最大單日淨流出，導致比特幣價格跌破關鍵支撐位。',
    category: 'Crypto',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    sentiment: 'Crisis',
    aiSuggestion: '市場情緒轉趨悲觀，需留意連鎖清算風險。保守投資人建議暫時觀望，激進者可尋找關鍵支撐位試單。',
    impactScore: 92
  },
  {
    id: '4',
    title: 'OPEC+ 意外宣佈擴大減產，原油期貨飆升',
    content: 'OPEC+ 會議意外達成協議，將自願減產規模擴大並延長至年底。消息一出，布蘭特原油期貨大漲超過 4%。',
    category: 'Futures',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
    sentiment: 'Opportunity',
    aiSuggestion: '能源價格短期有撐，可留意原油相關 ETF 或能源類股，但需防範通膨預期重燃風險。',
    impactScore: 80
  },
  {
    id: '5',
    title: '蘋果WWDC發表全新AI功能',
    content: 'Apple 在全球開發者大會上展示了其最新的 AI 系統，深度整合至 iOS 及 macOS，預計將帶動新一波換機潮。',
    category: 'US',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    sentiment: 'Opportunity',
    aiSuggestion: '蘋果供應鏈可望受惠換機潮，建議關注相關鏡頭、機殼及組裝廠。',
    impactScore: 70
  }
];

export const getNews = async (category?: string): Promise<NewsItem[]> => {
  try {
    const response = await fetch('http://localhost:3000/api/news');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const allNews: NewsItem[] = await response.json();
    
    if (category && category !== 'All') {
      return allNews.filter(news => news.category === category);
    }
    return allNews;
  } catch (error) {
    console.error("Could not fetch real news, falling back to mock data", error);
    if (category && category !== 'All') {
      return mockNews.filter(news => news.category === category);
    }
    return mockNews;
  }
};
