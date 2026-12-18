import { Search, ChevronDown } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useState } from "react";

type DiamondType = "Natural" | "Lab Grown";

interface Product {
  id: string;
  name: string;
  description: string;
  basePrice: number; // price at 1.0ct, 14K Yellow Gold, Natural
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
    basePrice: 3949,
    image: "💍",
    category: "Bracelets",
    tags: ["two-tone", "channel-set", "classic"],
  },
  {
    id: "2",
    name: "3-Stone Diamond Bracelet",
    description: "Three stunning diamond clusters carefully arranged",
    basePrice: 7249,
    image: "✨",
    category: "Bracelets",
    tags: ["diamond", "three-stone", "luxury"],
  },
  {
    id: "3",
    name: "Etude 3-Stone Diamond Bracelet",
    description: "The etude bracelet features a classic three-diamond design",
    basePrice: 5299,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude", "classic"],
  },
  {
    id: "4",
    name: "Three-Line Bead Bracelet",
    description: "Delicate bead work arranged in three elegant lines",
    basePrice: 4049,
    image: "✨",
    category: "Bracelets",
    tags: ["beaded", "three-line", "elegant"],
  },
  {
    id: "5",
    name: "Half-Bead Three-Line Bracelet",
    description: "Combining half-bead and three-line design elements",
    basePrice: 3849,
    image: "💍",
    category: "Bracelets",
    tags: ["beaded", "half-bead", "modern"],
  },
  {
    id: "6",
    name: "Etudes 3 Three Ring Diamond Bracelet",
    description: "Three perfectly coordinated diamond rings in one piece",
    basePrice: 6849,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude", "rings"],
  },
  {
    id: "7",
    name: "Half-Bead Column Diamond Tennis Bracelet",
    description: "Tennis bracelet with half-bead column design",
    basePrice: 5999,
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
    basePrice: 4499,
  },
];

const categories = ["All", "Bracelets", "Rings", "Necklaces", "Earrings"];

const diamondTypes: DiamondType[] = ["Natural", "Lab Grown"];

// Demo-only multipliers applied on top of each product's base price
// (base price = 1.0ct, 14K Yellow Gold, Natural).
const DIAMOND_TYPE_MULTIPLIERS: Record<DiamondType, number> = {
  Natural: 1,
  "Lab Grown": 0.55,
};

const caratOptions = [0.5, 0.75, 1, 1.5, 2, 3] as const;

const CARAT_MULTIPLIERS: Record<number, number> = {
  0.5: 0.55,
  0.75: 0.8,
  1: 1,
  1.5: 1.7,
  2: 2.5,
  3: 4.2,
};

const metalOptions = [
  "14K Yellow Gold",
  "14K White Gold",
  "18K Rose Gold",
  "Platinum",
] as const;

const METAL_MULTIPLIERS: Record<string, number> = {
  "14K Yellow Gold": 1,
  "14K White Gold": 1.05,
  "18K Rose Gold": 1.1,
  Platinum: 1.35,
};

interface ProductSelection {
  carat: number;
  metal: string;
}

const defaultSelection: ProductSelection = {
  carat: 1,
  metal: metalOptions[0],
};

function computePrice(
  basePrice: number,
  diamondType: DiamondType,
  selection: ProductSelection,
) {
  const price =
    basePrice *
    DIAMOND_TYPE_MULTIPLIERS[diamondType] *
    CARAT_MULTIPLIERS[selection.carat] *
    METAL_MULTIPLIERS[selection.metal];
  return Math.round(price / 10) * 10;
}

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [diamondType, setDiamondType] = useState<DiamondType>("Natural");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selections, setSelections] = useState<
    Record<string, ProductSelection>
  >({});

  const getSelection = (productId: string): ProductSelection =>
    selections[productId] ?? defaultSelection;

  const updateSelection = (
    productId: string,
    patch: Partial<ProductSelection>,
  ) => {
    setSelections((prev) => ({
      ...prev,
      [productId]: { ...getSelection(productId), ...patch },
    }));
  };

  const filteredProducts = catalogProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const displayPrice = computePrice(
      product.basePrice,
      diamondType,
      getSelection(product.id),
    );
    const matchesPrice =
      displayPrice >= priceRange[0] && displayPrice <= priceRange[1];

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <DashboardShell
      title="Jewelry catalog"
      subtitle="Browse and manage jewelry catalog and inventory."
    >
      <div>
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

          {/* Diamond Type Toggle */}
          <div className="mb-4 sm:mb-6">
            <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">
              Diamond Type
            </label>
            <div className="inline-flex rounded-md border border-slate-300 bg-slate-50 p-1">
              {diamondTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setDiamondType(type)}
                  className={cn(
                    "px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-medium rounded transition-colors",
                    diamondType === type
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900",
                  )}
                >
                  {type}
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              {diamondType === "Lab Grown"
                ? "Lab grown diamonds, same brilliance at a lower price."
                : "Naturally mined diamonds."}
            </p>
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
            filteredProducts.map((product) => {
              const selection = getSelection(product.id);
              const displayPrice = computePrice(
                product.basePrice,
                diamondType,
                selection,
              );

              return (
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
                      <span className="inline-block px-2 py-0.5 bg-blue-50 text-blue-700 text-xs rounded">
                        {diamondType}
                      </span>
                      {product.tags.slice(0, 1).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Carat & Metal Selectors */}
                    <div className="grid grid-cols-2 gap-2 mb-3 sm:mb-4">
                      <div>
                        <label className="block text-[10px] sm:text-xs font-medium text-slate-500 mb-1">
                          Carat Wt.
                        </label>
                        <select
                          value={selection.carat}
                          onChange={(e) =>
                            updateSelection(product.id, {
                              carat: parseFloat(e.target.value),
                            })
                          }
                          className="w-full h-8 px-2 border border-slate-300 rounded text-xs bg-white cursor-pointer hover:border-slate-400"
                        >
                          {caratOptions.map((carat) => (
                            <option key={carat} value={carat}>
                              {carat.toFixed(2)} ct
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] sm:text-xs font-medium text-slate-500 mb-1">
                          Metal
                        </label>
                        <select
                          value={selection.metal}
                          onChange={(e) =>
                            updateSelection(product.id, {
                              metal: e.target.value,
                            })
                          }
                          className="w-full h-8 px-2 border border-slate-300 rounded text-xs bg-white cursor-pointer hover:border-slate-400"
                        >
                          {metalOptions.map((metal) => (
                            <option key={metal} value={metal}>
                              {metal}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="mb-3 sm:mb-4 pb-3 sm:pb-4 border-t border-slate-200 pt-2 sm:pt-3">
                      <div className="text-xs sm:text-sm font-semibold text-slate-900">
                        Tag: ${displayPrice.toLocaleString()}
                      </div>
                      <div className="text-[10px] sm:text-xs text-slate-500">
                        {diamondType} · {selection.carat.toFixed(2)} ct ·{" "}
                        {selection.metal}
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
              );
            })
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-slate-600 text-sm sm:text-base">
                No products found matching your criteria.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}
