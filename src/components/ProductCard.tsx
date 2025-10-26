import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  brand?: string;
  rating: number;
  inStock: boolean;
  featured?: boolean;
}

const ProductCard = ({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  category,
  rating,
  inStock,
  featured = false,
}: ProductCardProps) => {
  const { addToCart } = useCart();
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (inStock) {
      addToCart({
        id,
        name,
        price,
        image,
      });
      toast.success("تمت إضافة المنتج إلى السلة");
    }
  };

  return (
    <Card className="group hover:shadow-hover transition-all duration-300 bg-background border-muted/50 hover:border-primary/20">
      <CardContent className="p-0">
        <Link to={`/product/${id}`}>
          <div className="relative overflow-hidden rounded-t-lg">
            <img
              src={image}
              alt={name}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300 bg-muted"
            />
            {featured && (
              <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">
                مميز
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="absolute top-2 right-2 bg-destructive text-destructive-foreground">
                خصم {discount}%
              </Badge>
            )}
            {!inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge
                  variant="secondary"
                  className="bg-muted text-muted-foreground"
                >
                  غير متوفر
                </Badge>
              </div>
            )}
          </div>
        </Link>

        <div className="p-4">
          <Badge
            variant="outline"
            className="text-xs mb-2 text-foreground border-muted"
          >
            {category}
          </Badge>

          <Link to={`/product/${id}`}>
            <h3 className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors line-clamp-2 text-foreground">
              {name}
            </h3>
          </Link>

          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center space-x-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground"
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">
              ({rating})
            </span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-primary">
                {price.toFixed(2)} ج.م
              </span>
              {originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {originalPrice.toFixed(2)} ج.م
                </span>
              )}
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          disabled={!inStock}
          variant={inStock ? "default" : "secondary"}
          onClick={handleAddToCart}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {inStock ? "أضف إلى السلة" : "غير متوفر"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
