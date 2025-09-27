import React, { useState } from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import DrawCard from '../components/DrawCard';
import Button from '../components/Button';
import { useDraws } from '../contexts/DrawContext';

const DrawsPage = () => {
  const { draws } = useDraws();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredDraws = draws.filter(draw => {
    const matchesSearch = draw.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         draw.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || draw.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || draw.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const categories = ['all', ...new Set(draws.map(draw => draw.category))];
  const statuses = [
    { value: 'all', label: 'All Draws' },
    { value: 'active', label: 'Active' },
    { value: 'ending_soon', label: 'Ending Soon' },
    { value: 'completed', label: 'Completed' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">All Draws</h1>
          <p className="text-gray-400">Discover and participate in provably fair draws</p>
        </div>
        <Link to="/create-draw">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Draw
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search draws..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {statuses.map(status => (
              <option key={status.value} value={status.value} className="bg-gray-800">
                {status.label}
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category} value={category} className="bg-gray-800">
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-400">
          Showing {filteredDraws.length} of {draws.length} draws
        </div>
      </div>

      {/* Draws Grid */}
      {filteredDraws.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredDraws.map(draw => (
            <DrawCard key={draw.drawId} draw={draw} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="space-y-4">
            <Filter className="w-16 h-16 text-gray-400 mx-auto" />
            <h3 className="text-xl font-semibold text-white">No draws found</h3>
            <p className="text-gray-400">
              Try adjusting your search terms or filters to find more draws.
            </p>
            <Link to="/create-draw">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create the first draw
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default DrawsPage;