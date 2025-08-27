import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useCart } from "@/contexts/CartContext";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const { cart } = useCart();
  const { t } = useTranslation();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar - Hidden on mobile */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-muted-foreground border-b">
          <div className="flex items-center gap-4">
            <span>{t('header.title')} - {t('header.subtitle')}</span>
            <span>•</span>
            <span>{t('header.freeShipping')}</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-foreground transition-colors">
              {t('header.contact')}
            </Link>
            <span>•</span>
            <span>{t('header.call')}</span>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg md:text-xl">
              P
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg md:text-xl font-bold text-foreground">{t('header.title')}</h1>
              <p className="text-xs text-muted-foreground">{t('header.subtitle')}</p>
            </div>
          </Link>

          {/* Search bar - Desktop */}
          <div className="hidden lg:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder={t('header.search')}
                className="pl-10 pr-4 h-11 bg-muted/50 border-muted focus:bg-background w-full"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 md:space-x-4">
            {/* Search button for mobile */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="lg:hidden"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              <Search className="h-5 w-5" />
            </Button>
            
            <div className="hidden sm:flex items-center space-x-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            
            <Button variant="ghost" size="sm" className="hidden md:flex text-muted-foreground hover:text-foreground">
              <User className="h-5 w-5 mr-2" />
              {t('header.account')}
            </Button>
            
            <Link to="/cart">
              <Button variant="ghost" size="sm" className="relative text-muted-foreground hover:text-foreground">
                <ShoppingCart className="h-5 w-5 md:mr-2" />
                <span className="hidden md:inline">{t('header.cart')}</span>
                {cart.itemCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-accent">
                    {cart.itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col space-y-4 mt-8">
                  <div className="flex flex-col space-y-2 mb-6">
                    <LanguageSwitcher />
                    <ThemeToggle />
                  </div>
                  
                  <Link to="/products" className="text-lg font-medium hover:text-primary transition-colors py-2">
                    {t('header.allProducts')}
                  </Link>
                  <Link to="/products/pipes" className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
                    {t('navigation.pipesAndFittings')}
                  </Link>
                  <Link to="/products/faucets" className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
                    {t('navigation.faucetsAndFixtures')}
                  </Link>
                  <Link to="/products/tools" className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
                    {t('navigation.handTools')}
                  </Link>
                  <Link to="/products/valves" className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
                    {t('navigation.valvesAndControls')}
                  </Link>
                  <Link to="/products/hardware" className="text-lg text-muted-foreground hover:text-foreground transition-colors py-2">
                    {t('navigation.hardware')}
                  </Link>
                  
                  <div className="pt-4 border-t">
                    <Button variant="ghost" className="w-full justify-start text-lg">
                      <User className="h-5 w-5 mr-2" />
                      {t('header.account')}
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile search bar */}
        {isSearchOpen && (
          <div className="lg:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="search"
                placeholder={t('header.search')}
                className="pl-10 pr-4 h-11 bg-muted/50 border-muted focus:bg-background"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden md:block py-3 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 lg:space-x-8">
              <Link to="/products" className="text-sm font-medium hover:text-primary transition-colors">
                {t('header.allProducts')}
              </Link>
              <Link to="/products/pipes" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('navigation.pipesAndFittings')}
              </Link>
              <Link to="/products/faucets" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('navigation.faucetsAndFixtures')}
              </Link>
              <Link to="/products/tools" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('navigation.handTools')}
              </Link>
              <Link to="/products/valves" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('navigation.valvesAndControls')}
              </Link>
              <Link to="/products/hardware" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {t('navigation.hardware')}
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;