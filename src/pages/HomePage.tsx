import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Truck, Shield, Clock, Phone } from "lucide-react";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-plumbing.jpg";

// Mock featured products data
const featuredProducts = [
  {
    id: "1",
    name: "Professional PVC Pipe Cutter",
    description: "Heavy-duty pipe cutter for PVC pipes up to 2 inches",
    price: 24.99,
    originalPrice: 29.99,
    image: "/placeholder.svg",
    category: "Hand Tools",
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
    rating: 5,
    inStock: true,
    featured: true
  },
  {
    id: "4",
    name: "Ball Valve Shut-Off Kit",
    description: "Professional-grade ball valve with easy shut-off mechanism",
    price: 34.99,
    image: "/placeholder.svg",
    category: "Valves & Controls",
    rating: 4,
    inStock: true,
    featured: true
  }
];

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-hero text-primary-foreground py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={heroImage} 
            alt="Professional plumbing supplies" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-hero/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              Professional Grade Supplies
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Quality Plumbing Supplies for Every Project
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
              From residential repairs to commercial installations, we provide the tools and materials 
              that professionals trust. Shop our comprehensive selection of pipes, fittings, fixtures, and tools.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button size="lg" variant="secondary" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  Shop All Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <Phone className="mr-2 h-5 w-5" />
                Call for Quote
              </Button>
            </div>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="absolute bottom-8 left-0 right-0">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex items-center justify-center space-x-2">
                <Truck className="h-5 w-5" />
                <span className="text-sm">Free Shipping on $50+</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Shield className="h-5 w-5" />
                <span className="text-sm">Professional Grade Quality</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="text-sm">Same-Day Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <CategoryGrid />

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Products</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our top-rated products trusted by professionals nationwide
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/products">
              <Button variant="outline" size="lg">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose ProPlumb?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to providing the best products and service in the industry
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guarantee</h3>
              <p className="text-muted-foreground">
                All products are tested and certified to meet industry standards
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">
                Same-day shipping available with next-day delivery options
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Support</h3>
              <p className="text-muted-foreground">
                Our team of plumbing professionals is here to help with any questions
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;