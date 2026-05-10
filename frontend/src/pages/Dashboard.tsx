import { useState, useEffect } from 'react';
import Header from '../components/Header';
import FilterBar from '../components/FilterBar';
import NewsCard from '../components/NewsCard';
import { getMockNews, type NewsItem } from '../services/mockDataService';
import { Loader2 } from 'lucide-react';

const Dashboard = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const data = await getMockNews(activeCategory);
        setNews(data);
      } catch (error) {
        console.error('Failed to fetch news', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Market Overview</h1>
          <p className="text-gray-400">AI-powered insights for your investments</p>
        </div>

        <FilterBar 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 text-accent">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            <p className="text-gray-400 font-medium animate-pulse">Analyzing market data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {news.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
            {news.length === 0 && (
              <div className="col-span-full py-20 text-center text-gray-500">
                <p className="text-lg">No news found for this category.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
