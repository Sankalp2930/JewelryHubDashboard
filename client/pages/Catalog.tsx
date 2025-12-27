import { ArrowLeft, Search, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
}

const catalogProducts: Product[] = [
  {
    id: "1",
    name: "Classic Two-Tone Channel Set Bracelet",
    description:
      "A sophisticated piece with two-tone gold and channel-set stones",
    price: 3949,
    image: "💍",
    category: "Bracelets",
    tags: ["two-tone", "channel-set", "classic"],
  },
  {
    id: "2",
    name: "3-Stone Diamond Bracelet",
    description: "Three stunning diamond clusters carefully arranged",
    price: 7249,
    image: "✨",
    category: "Bracelets",
    tags: ["diamond", "three-stone", "luxury"],
  },
  {
    id: "3",
    name: "Etude 3-Stone Diamond Bracelet",
    description: "The etude bracelet features a classic three-diamond design",
    price: 5299,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude", "classic"],
  },
  {
    id: "4",
    name: "Three-Line Bead Bracelet",
    description: "Delicate bead work arranged in three elegant lines",
    price: 4049,
    image: "✨",
    category: "Bracelets",
    tags: ["beaded", "three-line", "elegant"],
  },
  {
    id: "5",
    name: "Half-Bead Three-Line Bracelet",
    description: "Combining half-bead and three-line design elements",
    price: 3849,
    image: "💍",
    category: "Bracelets",
    tags: ["beaded", "half-bead", "modern"],
  },
  {
    id: "6",
    name: "Etudes 3 Three Ring Diamond Bracelet",
    description: "Three perfectly coordinated diamond rings in one piece",
    price: 6849,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude", "rings"],
  },
  {
    id: "7",
    name: "Half-Bead Column Diamond Tennis Bracelet",
    description: "Tennis bracelet with half-bead column design",
    price: 5999,
    image: "✨",
    category: "Bracelets",
    tags: ["tennis", "diamond", "column"],
  },
  {
    id: "8",
    name: "Classic Channel-Plate Bracelet",
    description: "The bracelet is completely channelized",
    image: "💍",
    category: "Bracelets",
    tags: ["channel", "classic", "plate"],
    price: 4499,
  },
];

const categories = ["All", "Bracelets", "Rings", "Necklaces", "Earrings"];

export default function Catalog() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const filteredProducts = catalogProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 sm:gap-4 px-3 sm:px-6 py-3 sm:py-4 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/")}
            title="Go back to dashboard"
            className="hover:bg-slate-100 h-9 w-9 sm:h-10 sm:w-10"
          >
            <ArrowLeft className="h-4 sm:h-5 w-4 sm:w-5 text-slate-600" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
              Jewelry Catalog
            </h1>
            <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-slate-600 line-clamp-1">
              Browse and manage jewelry catalog and inventory
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-3 sm:p-6 max-w-7xl mx-auto">
        {/* Search and Filters Section */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 sm:p-6 mb-4 sm:mb-6">
          {/* Search Bar */}
          <div className="mb-4 sm:mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-slate-400" />
              <Input
                placeholder="Search by name or description"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 sm:pl-10 h-9 sm:h-10 text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-9 sm:h-10 px-3 border border-slate-300 rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-slate-400"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
                Price Range: ${priceRange[0]} - ${priceRange[1]}
              </label>
              <input
                type="range"
                min="0"
                max="10000"
                step="500"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], parseInt(e.target.value)])
                }
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-xs sm:text-sm text-slate-600">
            Showing {filteredProducts.length} of {catalogProducts.length}{" "}
            products
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-lg border border-slate-200 bg-white overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Product Image */}
                <div className="h-32 sm:h-40 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-4xl sm:text-6xl">
                  {product.image}
                </div>

                {/* Product Content */}
                <div className="p-3 sm:p-4">
                  {/* Product Name */}
                  <h3 className="font-semibold text-xs sm:text-sm text-slate-900 line-clamp-2 mb-1">
                    {product.name.toUpperCase()}
                  </h3>

                  {/* Product Description */}
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-3 sm:mb-4">
                    {product.description}
                  </p>

                  {/* Tags/Specs */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {product.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mb-3 sm:mb-4 pb-3 sm:pb-4 border-t border-slate-200 pt-2 sm:pt-3">
                    <div className="text-xs sm:text-sm font-semibold text-slate-900">
                      Tag: ${product.price.toLocaleString()}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 text-xs sm:text-sm h-8 sm:h-9"
                    >
                      View
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      className="flex-1 text-xs sm:text-sm h-8 sm:h-9 bg-blue-600 hover:bg-blue-700"
                    >
                      Select
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-slate-600 text-sm sm:text-base">
                No products found matching your criteria.
              </p>
            </div>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-6 sm:mt-8">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="text-xs sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
}
