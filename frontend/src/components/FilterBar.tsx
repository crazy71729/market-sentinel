import { Search, Filter } from 'lucide-react';

interface FilterBarProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = ['All', 'Taiwan', 'US', 'Crypto', 'Futures'];

const FilterBar = ({ activeCategory, onCategoryChange }: FilterBarProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-800/50 p-4 rounded-xl border border-gray-800 mb-6">
      <div className="flex w-full md:w-auto overflow-x-auto pb-2 md:pb-0 gap-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeCategory === category
                ? 'bg-accent text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="flex w-full md:w-auto gap-3">
        <div className="relative flex-1 md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search news or symbols..."
            className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-gray-600"
          />
        </div>
        <button className="bg-gray-800 p-2 rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors text-gray-400 hover:text-white">
          <Filter className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
