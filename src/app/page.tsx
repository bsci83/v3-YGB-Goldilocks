import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Support Black-Owned Businesses
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover, support, and celebrate Black entrepreneurs in your community
          </p>
          
          {/* Search Bar */}
          <div className="flex gap-4 max-w-2xl mx-auto mb-8">
            <input
              type="text"
              placeholder="Search businesses..."
              className="flex-1 px-6 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Search
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 justify-center">
            <Link
              href="/businesses"
              className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse Directory
            </Link>
            <Link
              href="/add-business"
              className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
            >
              Add Your Business
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-green-600">500+</div>
              <div className="text-gray-600 mt-2">Black-Owned Businesses</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">10,000+</div>
              <div className="text-gray-600 mt-2">Community Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600">50+</div>
              <div className="text-gray-600 mt-2">Cities Covered</div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Preview */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center mb-8">Popular Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Restaurants', 'Beauty & Hair', 'Retail', 'Services', 'Health', 'Tech', 'Arts', 'Education'].map((category) => (
            <Link
              key={category}
              href={`/businesses?category=${category.toLowerCase()}`}
              className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className="text-lg font-semibold text-gray-800">{category}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}