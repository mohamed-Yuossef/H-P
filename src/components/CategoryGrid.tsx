import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import categoryPipes from "@/assets/category-pipes.jpg";
import categoryFaucets from "@/assets/category-faucets.jpg";
import categoryTools from "@/assets/category-tools.jpg";
import categoryValves from "@/assets/category-valves.jpg";

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  slug: string;
}

const categories: Category[] = [
  {
    id: "1",
    name: "Pipes & Fittings",
    description: "PVC, copper, steel pipes and all fittings",
    image: categoryPipes,
    productCount: 245,
    slug: "pipes"
  },
  {
    id: "2", 
    name: "Faucets & Fixtures",
    description: "Kitchen and bathroom faucets, fixtures",
    image: categoryFaucets,
    productCount: 156,
    slug: "faucets"
  },
  {
    id: "3",
    name: "Hand Tools",
    description: "Professional plumbing tools and equipment",
    image: categoryTools,
    productCount: 89,
    slug: "tools"
  },
  {
    id: "4",
    name: "Valves & Controls",
    description: "Shut-off valves, pressure regulators",
    image: categoryValves,
    productCount: 78,
    slug: "valves"
  },
  {
    id: "5",
    name: "Hardware & Fasteners",
    description: "Bolts, screws, brackets, and mounting hardware",
    image: "/placeholder.svg",
    productCount: 134,
    slug: "hardware"
  },
  {
    id: "6",
    name: "Safety Equipment",
    description: "Protective gear and safety equipment",
    image: "/placeholder.svg",
    productCount: 45,
    slug: "safety"
  }
];

const CategoryGrid = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Shop by Category</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find exactly what you need from our comprehensive selection of professional plumbing supplies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} to={`/products/${category.slug}`}>
              <Card className="group hover:shadow-hover transition-all duration-300 bg-gradient-card border-muted/50 hover:border-primary/20 h-full">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-3 right-3 bg-background/90 text-foreground">
                      {category.productCount} items
                    </Badge>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {category.description}
                    </p>
                    <div className="flex items-center text-primary group-hover:text-primary-hover transition-colors">
                      <span className="text-sm font-medium">Shop Now</span>
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;