'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getBusinessById, type Business } from '@/lib/supabase';

export default function BusinessDetailPage() {
  const params = useParams();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      loadBusiness(params.id as string);
    }
  }, [params.id]);

  async function loadBusiness(id: string) {
    try {
      const data = await getBusinessById(id);
      setBusiness(data);
    } catch (error) {
      console.error('Error loading business:', error);
      // For now, show mock data if not found
      setBusiness(getMockBusiness(id));
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <p className="text-gray-600">Business not found</p>
          <Link href="/businesses" className="text-green-600 hover:text-green-700 mt-4 inline-block">
            ← Back to directory
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back link */}
      <Link href="/businesses" className="text-green-600 hover:text-green-700 mb-6 inline-block">
        ← Back to directory
      </Link>

      {/* Business Header */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            {business.image_url && (
              <img 
                src={business.image_url} 
                alt={business.name}
                className="w-full h-64 object-cover rounded-lg mb-6"
              />
            )}
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{business.name}</h1>
            <p className="text-green-600 font-semibold mb-4">{business.category}</p>
            <p className="text-gray-600 mb-6">{business.description}</p>
            
            <div className="flex items-center gap-6 text-sm">
              <span className="flex items-center gap-1">
                ⭐ <strong>{business.rating.toFixed(1)}</strong> ({business.review_count} reviews)
              </span>
              {business.is_verified && (
                <span className="text-green-600 font-semibold">✓ Verified Business</span>
              )}
              {business.is_featured && (
                <span className="text-yellow-600 font-semibold">⭐ Featured</span>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            
            {business.address && (
              <div className="flex items-start gap-3">
                <span className="text-gray-500">📍</span>
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-gray-600">{business.address}</p>
                </div>
              </div>
            )}

            {business.phone && (
              <div className="flex items-start gap-3">
                <span className="text-gray-500">📞</span>
                <div>
                  <p className="font-medium">Phone</p>
                  <a href={`tel:${business.phone}`} className="text-green-600 hover:text-green-700">
                    {business.phone}
                  </a>
                </div>
              </div>
            )}

            {business.email && (
              <div className="flex items-start gap-3">
                <span className="text-gray-500">✉️</span>
                <div>
                  <p className="font-medium">Email</p>
                  <a href={`mailto:${business.email}`} className="text-green-600 hover:text-green-700">
                    {business.email}
                  </a>
                </div>
              </div>
            )}

            {business.website && (
              <div className="flex items-start gap-3">
                <span className="text-gray-500">🌐</span>
                <div>
                  <p className="font-medium">Website</p>
                  <a 
                    href={business.website} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700"
                  >
                    Visit Website →
                  </a>
                </div>
              </div>
            )}

            <div className="pt-6">
              <button className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                Leave a Review
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section (placeholder) */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <p className="text-gray-600">Reviews coming soon...</p>
      </div>
    </div>
  );
}

// Mock data function
function getMockBusiness(id: string): Business {
  return {
    id,
    name: 'Sample Business',
    description: 'This is a sample business for demonstration purposes.',
    category: 'Services',
    address: '123 Demo Street, City, State 12345',
    phone: '555-0123',
    email: 'contact@samplebusiness.com',
    website: 'https://samplebusiness.com',
    image_url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800',
    rating: 4.5,
    review_count: 42,
    is_verified: true,
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
}