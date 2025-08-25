import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";

// Mock products data
const allProducts = [
  {
    id: "1",
    name: "Professional PVC Pipe Cutter",
    description: "Heavy-duty pipe cutter for PVC pipes up to 2 inches",
    price: 24.99,
    originalPrice: 29.99,
    image: "/placeholder.svg",
    category: "Hand Tools",
    brand: "ProFlow",
    rating: 5,
    inStock: true,
    featured: true
  },
  {
    id: "2",
    name: "Chrome Kitchen Faucet with Pull-Down Sprayer",
    description: "Modern single-handle kitchen faucet with commercial-grade sprayer",
    price: 149.99,
    originalPrice: 199.99,
    image: "/placeholder.svg",
    category: "Faucets & Fixtures",
    brand: "AquaMax",
    rating: 4,
    inStock: true,
    featured: true
  },
  {
    id: "3",
    name: "1/2 Inch Copper Pipe Fittings Set",
    description: "Complete set of copper pipe fittings for residential plumbing",
    price: 89.99,
    image: "/placeholder.svg",
    category: "Pipes & Fittings",
    brand: "PipeMaster",
    rating: 5,
    inStock: true
  },
  {
    id: "4",
    name: "Ball Valve Shut-Off Kit",
    description: "Professional-grade ball valve with easy shut-off mechanism",
    price: 34.99,
    image: "/placeholder.svg",
    category: "Valves & Controls",
    brand: "FlowTech",
    rating: 4,
    inStock: true
  },
  {
    id: "5",
    name: "Stainless Steel Bathroom Faucet",
    description: "Brushed stainless steel single-handle bathroom faucet",
    price: 79.99,
    originalPrice: 99.99,
    image: "/placeholder.svg",
    category: "Faucets & Fixtures",
    brand: "HydroPro",
    rating: 4,
    inStock: false
  },
  {
    id: "6",
    name: "Adjustable Pipe Wrench Set",
    description: "Professional 3-piece adjustable pipe wrench set",
    price: 45.99,
    image: "/placeholder.svg",
    category: "Hand Tools",
    brand: "ProFlow",
    rating: 5,
    inStock: true
  }
];

const categories = [
  "All Categories",
  "Pipes & Fittings", 
  "Faucets & Fixtures",
  "Hand Tools",
  "Valves & Controls",
  "Hardware & Fasteners",
  "Safety Equipment"
];

const brands = [
  "All Brands",
  "ProFlow",
  "AquaMax",
  "PipeMaster",
  "FlowTech",
  "HydroPro"
];

const ProductsPage = () => {
  const [products] = useState(allProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedBrand, setSelectedBrand] = useState("All Brands");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory;
    const matchesBrand = selectedBrand === "All Brands" || product.brand === selectedBrand;
    const matchesStock = !inStockOnly || product.inStock;
    const matchesPrice = (!priceRange.min || product.price >= parseFloat(priceRange.min)) &&
                        (!priceRange.max || product.price <= parseFloat(priceRange.max));
    
    return matchesSearch && matchesCategory && matchesBrand && matchesStock && matchesPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Professional Plumbing Supplies</h1>
          <p className="text-muted-foreground">
            Browse our complete selection of quality plumbing products
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Brand Filter */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Select brand" />
              </SelectTrigger>
              <SelectContent>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name A-Z</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="flex border rounded-lg p-1">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* Filters Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Advanced Filters */}
          {(showFilters || window.innerWidth >= 1024) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filters</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Price Range</label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        placeholder="Min"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                      />
                      <Input
                        type="number"
                        placeholder="Max"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                      />
                    </div>
                  </div>

                  {/* Stock Filter */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Availability</label>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="inStock"
                        checked={inStockOnly}
                        onCheckedChange={(checked) => setInStockOnly(checked as boolean)}
                      />
                      <label htmlFor="inStock" className="text-sm">In stock only</label>
                    </div>
                  </div>

                  {/* Clear Filters */}
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("All Categories");
                        setSelectedBrand("All Brands");
                        setPriceRange({ min: "", max: "" });
                        setInStockOnly(false);
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {sortedProducts.length} products found
            </span>
            {selectedCategory !== "All Categories" && (
              <Badge variant="secondary">{selectedCategory}</Badge>
            )}
          </div>
        </div>

        {/* Products Grid */}
        <div className={viewMode === "grid" 
          ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
          : "space-y-4"
        }>
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All Categories");
                setSelectedBrand("All Brands");
                setPriceRange({ min: "", max: "" });
                setInStockOnly(false);
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;