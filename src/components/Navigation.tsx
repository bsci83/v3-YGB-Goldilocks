import Link from 'next/link';

export function Navigation() {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-green-600">YGB</span>
            <span className="text-xl font-semibold text-gray-800">YourGreenBook</span>
          </Link>

          {/* Main Nav */}
          <div className="flex items-center gap-6">
            <Link href="/businesses" className="text-gray-700 hover:text-green-600 transition-colors">
              Directory
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button className="text-gray-700 hover:text-green-600 transition-colors">
              Sign In
            </button>
            <Link 
              href="/add-business" 
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Add Business
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}