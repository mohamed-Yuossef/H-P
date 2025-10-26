import { useEffect, useRef, useState } from "react";
import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useCart } from "@/contexts/CartContext";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const { cart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // متغيرات التحكم في إظهار/إخفاء الهيدر مع الأنيميشن
  const [showHeader, setShowHeader] = useState(true);
  const lastScrollY = useRef(window.scrollY);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) {
        // اسكرول لتحت: أخفي الهيدر
        setShowHeader(false);
      } else if (currentScrollY < lastScrollY.current) {
        // اسكرول لفوق: أظهر الهيدر
        setShowHeader(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 transition-transform duration-600 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-4">
        {/* الشريط العلوي - مخفي على الجوال */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-muted-foreground border-b">
          <div className="flex items-center gap-4">
            <span>بروبلومب - مستلزمات السباكة الاحترافية</span>
            <span>•</span>
            <span>شحن مجاني للطلبات فوق 50$</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hover:text-foreground transition-colors"
            >
              اتصل بنا
            </Link>
            <span>•</span>
            <span>اتصل بنا على (555) 123-4567</span>
          </div>
        </div>

        {/* رأس الصفحة الرئيسي */}
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2 p-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg md:text-xl">
              H P
            </div>
            <div className="hidden sm:block">
              <h1 className="px-3 text-lg md:text-xl font-bold text-foreground">
                المصري
              </h1>
              <p className="px-3 py-1 text-xs text-muted-foreground">
                مستلزمات السباكة الاحترافية
              </p>
            </div>
          </Link>

          {/* شريط البحث - سطح المكتب */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="ابحث عن منتج أو تصنيف..."
                className="pl-10 pr-20 h-11 bg-muted/50 border-muted focus:bg-background w-full"
              />
            </div>
          </div>

          {/* الإجراءات */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* زر البحث للجوال */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>

            <div className="hidden sm:flex items-center space-x-2">
              <ThemeToggle />
            </div>

            {/* <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex text-muted-foreground hover:text-foreground"
            >
              <User className="h-5 w-5 mr-2" />
              حسابي
            </Button> */}

            <Link to="/cart">
              <Button
                variant="ghost"
                size="sm"
                className="relative text-muted-foreground hover:text-foreground"
              >
                <ShoppingCart className="h-5 w-5 md:mr-2" />
                <span className="hidden md:inline">سلة المشتريات</span>
                {cart.itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs ">
                    {cart.itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* قائمة الجوال */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-8">
                  <div className="flex flex-col space-y-2 mb-6">
                    <ThemeToggle />
                  </div>
                  <div className="flex-col space-y-1 border-b pb-4">
                    <Link
                      to="/products"
                      className="text-lg font-medium hover:text-primary transition-colors py-2 px-5"
                    >
                      جميع المنتجات
                    </Link>
                  </div>

                  <div className="pt-4 border-t">
                    <Button
                      variant="ghost"
                      className="w-full justify-start text-lg"
                    >
                      <User className="h-5 w-5 mr-2" />
                      حسابي
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* شريط البحث للجوال */}
        {isSearchOpen && (
          <div className="lg:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder="ابحث عن منتج أو تصنيف..."
                className="pl-10 pr-4 h-11 bg-muted/50 border-muted focus:bg-background"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* قائمة التنقل لسطح المكتب */}
        <nav className="hidden md:block py-3 border-t">
          <div className="flex items-center justify-between">
            <div className="mx-auto">
              <Link
                to="/products"
                className="text-sm font-medium hover:text-primary transition-colors "
              >
                جميع المنتجات
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
