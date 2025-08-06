'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getBusinesses, searchBusinesses, type Business } from '@/lib/supabase';

// Simple Business Card Component
function BusinessCard({ business }: { business: Business }) {
  return (
    <Link href={`/businesses/${business.id}`}>
      <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer">
        {business.image_url && (
          <img 
            src={business.image_url} 
            alt={business.name}
            className="w-full h-48 object-cover rounded-lg mb-4"
          />
        )}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{business.name}</h3>
        <p className="text-sm text-green-600 mb-2">{business.category}</p>
        <p className="text-gray-600 text-sm line-clamp-2">{business.description}</p>
        
        <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
          <span>⭐ {business.rating.toFixed(1)}</span>
          <span>({business.review_count} reviews)</span>
          {business.is_verified && <span className="text-green-600">✓ Verified</span>}
        </div>
      </div>
    </Link>
  );
}

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // Load businesses on mount
  useEffect(() => {
    loadBusinesses();
  }, []);

  async function loadBusinesses() {
    try {
      const data = await getBusinesses();
      setBusinesses(data);
    } catch (error) {
      console.error('Error loading businesses:', error);
      // For now, show mock data if Supabase isn't configured
      setBusinesses(getMockBusinesses());
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    if (!searchQuery.trim()) {
      loadBusinesses();
      return;
    }
    
    setLoading(true);
    try {
      const data = await searchBusinesses(searchQuery);
      setBusinesses(data);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  }

  // Filter by category
  const filteredBusinesses = selectedCategory
    ? businesses.filter(b => b.category.toLowerCase() === selectedCategory.toLowerCase())
    : businesses;

  const categories = ['Restaurants', 'Beauty & Hair', 'Retail', 'Services', 'Health', 'Tech', 'Arts', 'Education'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Business Directory</h1>
            <Link href="/" className="text-green-600 hover:text-green-700">
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="container mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex gap-4 mb-6">
            <input
              type="text"
              placeholder="Search businesses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Search
            </button>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory('')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                !selectedCategory 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Business Grid */}
      <div className="container mx-auto px-4 pb-12">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Loading businesses...</p>
          </div>
        ) : filteredBusinesses.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No businesses found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Temporary mock data until Supabase is connected
function getMockBusinesses(): Business[] {
  return [
    {
      id: '1',
      name: 'Soul Food Kitchen',
      description: 'Authentic Southern cuisine with a modern twist',
      category: 'Restaurants',
      address: '123 Main St',
      phone: '555-0100',
      email: 'info@soulfood.com',
      website: 'https://soulfood.com',
      image_url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
      rating: 4.8,
      review_count: 127,
      is_verified: true,
      is_featured: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: 'Natural Hair Studio',
      description: 'Specializing in natural hair care and styling',
      category: 'Beauty & Hair',
      address: '456 Oak Ave',
      phone: '555-0200',
      email: 'hello@naturalhai.com',
      website: 'https://naturalhair.com',
      image_url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
      rating: 4.9,
      review_count: 89,
      is_verified: true,
      is_featured: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: '3',
      name: 'Tech Solutions Inc',
      description: 'IT consulting and software development',
      category: 'Tech',
      address: '789 Tech Blvd',
      phone: '555-0300',
      email: 'contact@techsolutions.com',
      website: 'https://techsolutions.com',
      image_url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400',
      rating: 4.7,
      review_count: 45,
      is_verified: false,
      is_featured: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}