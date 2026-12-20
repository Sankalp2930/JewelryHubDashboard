import { Search, ChevronDown, Gem } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
}

const catalogProducts: Product[] = [
  {
    id: "1",
    name: "Classic two-tone channel set bracelet",
    description:
      "A sophisticated piece with two-tone gold and channel-set stones",
    price: 3949,
    category: "Bracelets",
    tags: ["two-tone", "channel-set", "classic"],
  },
  {
    id: "2",
    name: "3-stone diamond bracelet",
    description: "Three stunning diamond clusters carefully arranged",
    price: 7249,
    category: "Bracelets",
    tags: ["diamond", "three-stone", "luxury"],
  },
  {
    id: "3",
    name: "Etude 3-stone diamond bracelet",
    description: "The etude bracelet features a classic three-diamond design",
    price: 5299,
    category: "Bracelets",
    tags: ["diamond", "etude", "classic"],
  },
  {
    id: "4",
    name: "Three-line bead bracelet",
    description: "Delicate bead work arranged in three elegant lines",
    price: 4049,
    category: "Bracelets",
    tags: ["beaded", "three-line", "elegant"],
  },
  {
    id: "5",
    name: "Half-bead three-line bracelet",
    description: "Combining half-bead and three-line design elements",
    price: 3849,
    category: "Bracelets",
    tags: ["beaded", "half-bead", "modern"],
  },
  {
    id: "6",
    name: "Etudes 3 three ring diamond bracelet",
    description: "Three perfectly coordinated diamond rings in one piece",
    price: 6849,
    category: "Bracelets",
    tags: ["diamond", "etude", "rings"],
  },
  {
    id: "7",
    name: "Half-bead column diamond tennis bracelet",
    description: "Tennis bracelet with half-bead column design",
    price: 5999,
    category: "Bracelets",
    tags: ["tennis", "diamond", "column"],
  },
  {
    id: "8",
    name: "Classic channel-plate bracelet",
    description: "The bracelet is completely channelized",
    price: 4499,
    category: "Bracelets",
    tags: ["channel", "classic", "plate"],
  },
];

const categories = ["All", "Bracelets", "Rings", "Necklaces", "Earrings"];

export default function Catalog() {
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
    <DashboardShell
      title="Style bank"
      subtitle="Browse, tag, and manage catalog items"
    >
      <div>
        {/* Search and Filters Section */}
        <div className="gem-card p-3 sm:p-6 mb-4 sm:mb-6">
          {/* Search Bar */}
          <div className="mb-4 sm:mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 sm:h-5 w-4 sm:w-5 text-gem-subtle" />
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
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-2">
                Category
              </label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-9 sm:h-10 px-3 border border-gem-border rounded-md text-xs sm:text-sm bg-white appearance-none cursor-pointer hover:border-gem-subtle"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gem-muted mb-2">
                Price range: ${priceRange[0]} - ${priceRange[1]}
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
                className="w-full h-2 bg-gem-border rounded-lg appearance-none cursor-pointer accent-gem-accent"
              />
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-xs sm:text-sm text-gem-muted">
            Showing {filteredProducts.length} of {catalogProducts.length}{" "}
            products
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.id} className="gem-card overflow-hidden p-0">
                {/* Product Image */}
                <div className="h-32 sm:h-40 bg-gem-bg flex items-center justify-center">
                  <Gem className="h-10 w-10 sm:h-14 sm:w-14 text-gem-accent" strokeWidth={1.25} />
                </div>

                {/* Product Content */}
                <div className="p-3 sm:p-4">
                  {/* Product Name */}
                  <h3 className="font-semibold text-xs sm:text-sm text-gem-ink line-clamp-2 mb-1">
                    {product.name}
                  </h3>

                  {/* Product Description */}
                  <p className="text-xs sm:text-sm text-gem-muted line-clamp-2 mb-3 sm:mb-4">
                    {product.description}
                  </p>

                  {/* Tags/Specs */}
                  <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                    {product.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="inline-block px-2 py-0.5 bg-gem-bg text-gem-muted text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price */}
                  <div className="mb-3 sm:mb-4 pb-3 sm:pb-4 border-t border-gem-divider pt-2 sm:pt-3">
                    <div className="gem-num text-xs sm:text-sm font-semibold text-gem-ink">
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
                      className="flex-1 text-xs sm:text-sm h-8 sm:h-9"
                    >
                      Select
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gem-muted text-sm sm:text-base">
                No products found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
