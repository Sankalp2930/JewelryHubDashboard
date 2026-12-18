import { Search, ChevronDown, Heart, Minus, Plus } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

type DiamondType = "Natural" | "Lab Grown";
type Metal = "White" | "Yellow" | "Rose";

interface CaratOption {
  label: string;
  value: number;
  multiplier: number;
}

const CARAT_OPTIONS: CaratOption[] = [
  { label: "½ ct", value: 0.5, multiplier: 0.42 },
  { label: "¾ ct", value: 0.75, multiplier: 0.68 },
  { label: "1 ct", value: 1, multiplier: 1 },
  { label: "1½ ct", value: 1.5, multiplier: 1.85 },
  { label: "2 ct", value: 2, multiplier: 2.6 },
];

const METAL_OPTIONS: { label: Metal; swatch: string; multiplier: number }[] = [
  { label: "White", swatch: "bg-slate-300", multiplier: 1 },
  { label: "Yellow", swatch: "bg-yellow-400", multiplier: 0.98 },
  { label: "Rose", swatch: "bg-rose-300", multiplier: 1.03 },
];

const DIAMOND_TYPE_MULTIPLIER: Record<DiamondType, number> = {
  Natural: 1,
  "Lab Grown": 0.55,
};

interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tags: string[];
  shipDate: string;
}

const catalogProducts: Product[] = [
  {
    id: "1",
    sku: "ES47100-14WE",
    name: "Round Diamond Stud Earrings",
    description: "4-Prong Wire Basket · Screw Back",
    price: 1098,
    image: "💍",
    category: "Earrings",
    tags: ["stud", "classic"],
    shipDate: "Thu, Dec 17",
  },
  {
    id: "2",
    name: "Classic Two-Tone Channel Set Bracelet",
    sku: "BR20394-14WE",
    description:
      "A sophisticated piece with two-tone gold and channel-set stones",
    price: 3949,
    image: "💍",
    category: "Bracelets",
    tags: ["two-tone", "channel-set"],
    shipDate: "Fri, Dec 18",
  },
  {
    id: "3",
    name: "3-Stone Diamond Bracelet",
    sku: "BR30221-14WE",
    description: "Three stunning diamond clusters carefully arranged",
    price: 7249,
    image: "✨",
    category: "Bracelets",
    tags: ["diamond", "three-stone"],
    shipDate: "Mon, Dec 21",
  },
  {
    id: "4",
    name: "Etude 3-Stone Diamond Bracelet",
    sku: "BR30877-14WE",
    description: "The etude bracelet features a classic three-diamond design",
    price: 5299,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude"],
    shipDate: "Thu, Dec 17",
  },
  {
    id: "5",
    name: "Three-Line Bead Bracelet",
    sku: "BR40112-14WE",
    description: "Delicate bead work arranged in three elegant lines",
    price: 4049,
    image: "✨",
    category: "Bracelets",
    tags: ["beaded", "three-line"],
    shipDate: "Wed, Dec 23",
  },
  {
    id: "6",
    name: "Half-Bead Three-Line Bracelet",
    sku: "BR40556-14WE",
    description: "Combining half-bead and three-line design elements",
    price: 3849,
    image: "💍",
    category: "Bracelets",
    tags: ["beaded", "half-bead"],
    shipDate: "Fri, Dec 18",
  },
  {
    id: "7",
    name: "Etudes 3 Three Ring Diamond Bracelet",
    sku: "BR50219-14WE",
    description: "Three perfectly coordinated diamond rings in one piece",
    price: 6849,
    image: "💎",
    category: "Bracelets",
    tags: ["diamond", "etude", "rings"],
    shipDate: "Tue, Dec 22",
  },
  {
    id: "8",
    name: "Half-Bead Column Diamond Tennis Bracelet",
    sku: "BR60845-14WE",
    description: "Tennis bracelet with half-bead column design",
    price: 5999,
    image: "✨",
    category: "Bracelets",
    tags: ["tennis", "diamond"],
    shipDate: "Thu, Dec 17",
  },
];

const categories = ["All", "Bracelets", "Rings", "Necklaces", "Earrings"];

function ProductCard({
  product,
  diamondType,
  metal,
  carat,
}: {
  product: Product;
  diamondType: DiamondType;
  metal: Metal;
  carat: CaratOption;
}) {
  const [quantity, setQuantity] = useState(1);
  const [favorited, setFavorited] = useState(false);

  const metalOption = METAL_OPTIONS.find((m) => m.label === metal)!;
  const price = Math.round(
    product.price *
      carat.multiplier *
      metalOption.multiplier *
      DIAMOND_TYPE_MULTIPLIER[diamondType],
  );

  return (
    <div className="h-full gem-card overflow-hidden flex flex-col">
      {/* Top bar: diamond type + favorite */}
      <div className="flex items-center justify-between px-3 sm:px-4 pt-3 sm:pt-4">
        <Badge
          variant="outline"
          className={cn(
            "font-medium",
            diamondType === "Natural"
              ? "border-gem-border text-gem-ink"
              : "border-gem-info/40 bg-gem-info/10 text-gem-info",
          )}
        >
          {diamondType}
        </Badge>
        <button
          onClick={() => setFavorited((f) => !f)}
          aria-label="Favorite"
          className="text-gem-subtle hover:text-rose-500"
        >
          <Heart
            className={cn(
              "h-4 w-4 sm:h-5 sm:w-5",
              favorited && "fill-rose-500 text-rose-500",
            )}
          />
        </button>
      </div>

      {/* Ship status */}
      <div className="px-3 sm:px-4 mt-2">
        <Badge
          variant="outline"
          className="border-gem-warn/40 bg-gem-warn/10 text-gem-warn font-medium"
        >
          <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-gem-warn" />
          Made to order · Ships {product.shipDate}
        </Badge>
      </div>

      {/* Product Image */}
      <div className="h-28 sm:h-36 flex items-center justify-center text-4xl sm:text-6xl">
        {product.image}
      </div>

      {/* Product Content */}
      <div className="px-3 sm:px-4 pb-3 sm:pb-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className="text-[10px] sm:text-xs text-gem-subtle">
            #{product.sku}
          </span>
          <Badge variant="secondary" className="text-[10px] sm:text-xs">
            {diamondType === "Natural" ? "Earth mined" : "Lab Grown"}
          </Badge>
        </div>

        <h3 className="font-semibold text-xs sm:text-sm text-gem-ink mb-1 line-clamp-1 min-h-[1rem] sm:min-h-[1.25rem]">
          {product.name}
        </h3>
        <p className="text-xs sm:text-sm text-gem-muted mb-3 line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem]">
          {product.description}
        </p>

        {/* Price */}
        <div className="mb-3 sm:mb-4 pb-3 border-b border-gem-border">
          <div className="text-[10px] sm:text-xs text-gem-subtle">
            Wholesale price / pair
          </div>
          <div className="flex items-end justify-between">
            <span className="gem-num text-lg sm:text-xl font-bold text-gem-ink">
              ${price.toLocaleString()}
            </span>
            <span className="text-right text-[10px] sm:text-xs text-gem-muted">
              Made to order
              <br />
              Ships by {product.shipDate}
            </span>
          </div>
        </div>

        {/* Selected metal + carat summary (set via the filters above) */}
        <div className="mb-3 flex items-center gap-2 text-[10px] sm:text-xs">
          <span className="inline-flex items-center gap-1 rounded-md border border-gem-border px-2 py-1 text-gem-ink">
            <span
              className={cn("h-2.5 w-2.5 rounded-full", metalOption.swatch)}
            />
            14K {metal} Gold
          </span>
          <span className="inline-flex items-center rounded-md border border-gem-border px-2 py-1 text-gem-ink">
            {carat.label} CTTW
          </span>
        </div>

        <div className="flex-1" />

        {/* Quantity + Add to Order */}
        <div className="flex gap-2 mt-2">
          <div className="flex items-center border border-gem-border rounded-md">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center text-gem-muted hover:bg-gem-bg"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-6 text-center text-xs sm:text-sm">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center text-gem-muted hover:bg-gem-bg"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <Button
            variant="default"
            size="sm"
            className="flex-1 text-xs sm:text-sm h-8 sm:h-9 bg-gem-sidebar hover:bg-gem-sidebar/90"
          >
            Add to Order
          </Button>
        </div>

        {/* Footer links */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gem-divider text-[10px] sm:text-xs text-gem-subtle">
          <button className="hover:text-gem-ink">Compare</button>
          <button className="hover:text-gem-ink">Share</button>
          <button className="hover:text-gem-ink">Customize</button>
        </div>
      </div>
    </div>
  );
}

export default function Catalog() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [diamondType, setDiamondType] = useState<DiamondType>("Natural");
  const [metal, setMetal] = useState<Metal>("White");
  const [carat, setCarat] = useState<CaratOption>(CARAT_OPTIONS[2]);

  const filteredProducts = catalogProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardShell
      title="Jewelry catalog"
      subtitle="Browse and manage jewelry catalog and inventory."
    >
      <div>
        {/* Search and Filters Section */}
        <div className="gem-card p-2.5 sm:p-3.5 mb-3 sm:mb-4">
          {/* Search + Filters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {/* Search Bar */}
            <div>
              <label className="block text-[10px] font-medium text-gem-ink mb-1">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gem-subtle" />
                <Input
                  placeholder="Search by name or description"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-7 h-8 text-xs border-gem-border"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-[10px] font-medium text-gem-ink mb-1">
                Category
              </label>
              <div className="relative">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-8 px-2 border border-gem-border rounded-md text-xs bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            {/* Diamond Type Filter */}
            <div>
              <label className="block text-[10px] font-medium text-gem-ink mb-1">
                Diamond Type
              </label>
              <div className="flex rounded-md border border-gem-border p-0.5 h-8">
                {(["Natural", "Lab Grown"] as DiamondType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setDiamondType(type)}
                    className={cn(
                      "flex-1 rounded text-[11px] transition-colors",
                      diamondType === type
                        ? "bg-gem-accent text-gem-sidebar font-medium"
                        : "text-gem-muted hover:text-gem-ink",
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Filter */}
            <div>
              <label className="block text-[10px] font-medium text-gem-ink mb-1">
                Metal
              </label>
              <div className="relative">
                <select
                  value={metal}
                  onChange={(e) => setMetal(e.target.value as Metal)}
                  className="w-full h-8 px-2 border border-gem-border rounded-md text-xs bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  {METAL_OPTIONS.map((m) => (
                    <option key={m.label} value={m.label}>
                      14K {m.label} Gold
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gem-subtle pointer-events-none" />
              </div>
            </div>

            {/* Carat Weight Filter */}
            <div>
              <label className="block text-[10px] font-medium text-gem-ink mb-1">
                Carat Weight
              </label>
              <div className="relative">
                <select
                  value={carat.value}
                  onChange={(e) =>
                    setCarat(
                      CARAT_OPTIONS.find(
                        (c) => c.value === parseFloat(e.target.value),
                      ) ?? CARAT_OPTIONS[2],
                    )
                  }
                  className="w-full h-8 px-2 border border-gem-border rounded-md text-xs bg-white appearance-none cursor-pointer hover:border-gem-accent/50"
                >
                  {CARAT_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label} CTTW
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gem-subtle pointer-events-none" />
              </div>
            </div>

          </div>

          {/* Results Count */}
          <div className="mt-2.5 text-[11px] text-gem-subtle">
            Showing {filteredProducts.length} of {catalogProducts.length}{" "}
            products
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                diamondType={diamondType}
                metal={metal}
                carat={carat}
              />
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
