import { ShoppingCart } from "lucide-react";

export default function Navbar({ searchQuery, setSearchQuery }) {
  return (
    <nav className="flex items-center justify-between bg-indigo-600 text-white p-4 shadow-md">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <ShoppingCart className="w-6 h-6" />
        <h1 className="text-lg font-bold">ShopEase</h1>
      </div>

      {/* Right: Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 rounded-lg text-black focus:outline-none w-64"
        />
      </div>
    </nav>
  );
}
