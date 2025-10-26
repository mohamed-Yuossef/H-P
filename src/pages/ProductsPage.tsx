import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Grid3X3, List, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import productsData from "@/data/products.json";

// المنتجات من ملف البيانات
const allProducts = productsData;

const categories = [
  "كل التصنيفات",
  "أنابيب ووصلات",
  "حنفيات وتركيبات",
  "أدوات يدوية",
  "صمامات وتحكم",
  "عدد ومثبتات",
  "معدات السلامة",
];

const brands = [
  "كل العلامات التجارية",
  "برو فلو",
  "أكوا ماكس",
  "بايب ماستر",
  "فلو تك",
  "هيدرو برو",
];

const ProductsPage = () => {
  const [products] = useState(allProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("كل التصنيفات");
  const [selectedBrand, setSelectedBrand] = useState("كل العلامات التجارية");
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "كل التصنيفات" ||
      product.category === selectedCategory;
    const matchesBrand =
      selectedBrand === "كل العلامات التجارية" ||
      product.brand === selectedBrand;
    const matchesStock = !inStockOnly || product.inStock;
    const matchesPrice =
      (!priceRange.min || product.price >= parseFloat(priceRange.min)) &&
      (!priceRange.max || product.price <= parseFloat(priceRange.max));

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesStock &&
      matchesPrice
    );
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
    <div className="min-h-screen bg-background transition-colors">
      <div className="container mx-auto px-4 py-8">
        {/* العنوان */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-foreground">
            مستلزمات السباكة الاحترافية
          </h1>
          <p className="text-muted-foreground">
            تصفح مجموعتنا الكاملة من منتجات السباكة عالية الجودة
          </p>
        </div>

        {/* البحث والفلاتر */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* البحث */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="ابحث عن المنتجات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-muted/50 border-muted focus:bg-background text-foreground"
              />
            </div>

            {/* تصفية التصنيف */}
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger className="w-full lg:w-48 bg-muted/50 border-muted text-foreground">
                <SelectValue placeholder="اختر التصنيف" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* تصفية العلامة التجارية */}
            <Select value={selectedBrand} onValueChange={setSelectedBrand}>
              <SelectTrigger className="w-full lg:w-48 bg-muted/50 border-muted text-foreground">
                <SelectValue placeholder="اختر العلامة التجارية" />
              </SelectTrigger>
              <SelectContent>
                {brands.map((brand) => (
                  <SelectItem key={brand} value={brand}>
                    {brand}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* ترتيب */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full lg:w-48 bg-muted/50 border-muted text-foreground">
                <SelectValue placeholder="ترتيب حسب" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">الاسم من أ إلى ي</SelectItem>
                <SelectItem value="price-low">السعر: الأقل أولاً</SelectItem>
                <SelectItem value="price-high">السعر: الأعلى أولاً</SelectItem>
                <SelectItem value="rating">الأعلى تقييماً</SelectItem>
              </SelectContent>
            </Select>

            {/* عرض الشبكة أو القائمة */}
            <div className="flex gap-2 border rounded-lg p-1 bg-muted/50">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="dark:text-white text-black bg-transparent"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="text-foreground"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>

            {/* زر إظهار الفلاتر */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden text-foreground border-muted"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              فلاتر
            </Button>
          </div>

          {/* الفلاتر المتقدمة */}
          {(showFilters || window.innerWidth >= 1024) && (
            <Card className="bg-muted/40 border-muted">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">
                  الفلاتر
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* نطاق السعر */}
                  <div>
                    <label className="text-sm font-medium mb-2 block text-foreground">
                      نطاق السعر
                    </label>
                    <div className="flex space-x-2">
                      <Input
                        type="number"
                        placeholder="الأقل"
                        value={priceRange.min}
                        onChange={(e) =>
                          setPriceRange((prev) => ({
                            ...prev,
                            min: e.target.value,
                          }))
                        }
                        className="bg-muted/50 border-muted text-foreground"
                      />
                      <Input
                        type="number"
                        placeholder="الأعلى"
                        value={priceRange.max}
                        onChange={(e) =>
                          setPriceRange((prev) => ({
                            ...prev,
                            max: e.target.value,
                          }))
                        }
                        className="bg-muted/50 border-muted text-foreground"
                      />
                    </div>
                  </div>

                  {/* التوفر في المخزون */}
                  <div>
                    <label className="text-sm font-medium mb-2 block text-foreground">
                      التوفر
                    </label>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="inStock"
                        checked={inStockOnly}
                        onCheckedChange={(checked) =>
                          setInStockOnly(checked as boolean)
                        }
                        className="border-muted"
                      />
                      <label
                        htmlFor="inStock"
                        className="text-sm text-foreground"
                      >
                        متوفر فقط
                      </label>
                    </div>
                  </div>

                  {/* زر مسح الفلاتر */}
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSearchTerm("");
                        setSelectedCategory("كل التصنيفات");
                        setSelectedBrand("كل العلامات التجارية");
                        setPriceRange({ min: "", max: "" });
                        setInStockOnly(false);
                      }}
                      className="text-foreground border-muted"
                    >
                      مسح الفلاتر
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* النتائج */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {sortedProducts.length} منتج تم العثور عليه
            </span>
            {selectedCategory !== "كل التصنيفات" && (
              <Badge variant="secondary">{selectedCategory}</Badge>
            )}
          </div>
        </div>

        {/* شبكة المنتجات */}
        <div
          className={
            viewMode === "grid"
              ? "grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
          }
        >
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              لا توجد منتجات مطابقة للبحث أو الفلاتر.
            </p>
            <Button
              variant="outline"
              className="mt-4 text-foreground border-muted"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("كل التصنيفات");
                setSelectedBrand("كل العلامات التجارية");
                setPriceRange({ min: "", max: "" });
                setInStockOnly(false);
              }}
            >
              مسح جميع الفلاتر
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsPage;
