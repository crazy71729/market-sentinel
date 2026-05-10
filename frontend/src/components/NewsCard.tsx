import { TrendingUp, TrendingDown, Minus, Clock, Zap } from 'lucide-react';
import type { NewsItem } from '../services/mockDataService';

interface NewsCardProps {
  news: NewsItem;
}

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 1000 / 60);
  
  if (diffInMinutes < 60) return `${diffInMinutes} 分鐘前`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} 小時前`;
  return new Intl.DateTimeFormat('zh-TW', { month: 'short', day: 'numeric' }).format(date);
};

const SentimentIcon = ({ sentiment }: { sentiment: NewsItem['sentiment'] }) => {
  switch (sentiment) {
    case 'Opportunity':
      return <TrendingUp className="w-4 h-4 text-emerald-400" />;
    case 'Crisis':
      return <TrendingDown className="w-4 h-4 text-rose-400" />;
    default:
      return <Minus className="w-4 h-4 text-gray-400" />;
  }
};

const NewsCard = ({ news }: NewsCardProps) => {
  const isOpportunity = news.sentiment === 'Opportunity';
  const isCrisis = news.sentiment === 'Crisis';

  return (
    <div className="group bg-gray-800/40 border border-gray-800 hover:border-gray-700 rounded-xl p-5 transition-all duration-300 hover:bg-gray-800/60 hover:shadow-lg hover:shadow-black/50">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-gray-900 text-gray-300 border border-gray-700">
            {news.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-gray-500">
            <Clock className="w-3 h-3" />
            {formatTime(news.timestamp)}
          </span>
        </div>
        
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border
          ${isOpportunity ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' : ''}
          ${isCrisis ? 'bg-rose-400/10 text-rose-400 border-rose-400/20' : ''}
          ${!isOpportunity && !isCrisis ? 'bg-gray-700/50 text-gray-400 border-gray-700' : ''}
        `}>
          <SentimentIcon sentiment={news.sentiment} />
          {news.sentiment === 'Opportunity' ? '機會' : news.sentiment === 'Crisis' ? '危機' : '中立'}
        </div>
      </div>

      <h3 className="text-lg font-bold text-gray-100 mb-2 leading-tight group-hover:text-accent transition-colors">
        {news.title}
      </h3>
      
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {news.content}
      </p>

      <div className="mt-auto pt-4 border-t border-gray-800/80">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 bg-accent/20 p-1 rounded">
            <Zap className="w-3.5 h-3.5 text-accent" />
          </div>
          <div>
            <span className="text-xs font-semibold text-accent block mb-0.5">AI 分析</span>
            <p className="text-sm text-gray-300 italic">
              "{news.aiSuggestion}"
            </p>
          </div>
        </div>
        <div className="mt-3 flex justify-between items-center">
          <div className="w-full bg-gray-900 rounded-full h-1.5 mr-4 overflow-hidden">
            <div 
              className={`h-full rounded-full ${isOpportunity ? 'bg-emerald-500' : isCrisis ? 'bg-rose-500' : 'bg-gray-500'}`}
              style={{ width: `${news.impactScore}%` }}
            />
          </div>
          <span className="text-xs text-gray-500 whitespace-nowrap">影響力: {news.impactScore}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
