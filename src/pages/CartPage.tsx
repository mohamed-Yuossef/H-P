import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-md px-4 py-8">
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-2xl font-bold mb-4">سلة التسوق فارغة</h1>
            <p className="text-muted-foreground mb-8">
              ابدأ التسوق لإضافة منتجات إلى سلتك
            </p>
            <Link to="/products">
              <Button className="w-full">تصفح المنتجات</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-2 sm:px-4 py-8">
        <div className="mb-8 text-center sm:text-right">
          <h1 className="text-3xl font-bold mb-2">سلة التسوق</h1>
          <p className="text-muted-foreground">
            {cart.itemCount} {cart.itemCount === 1 ? "منتج" : "منتجات"} في السلة
          </p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8">
          {/* عناصر السلة */}
          <div className="lg:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col sm:flex-row items-center sm:items-stretch"
              >
                <CardContent className="p-4 w-full flex flex-col sm:flex-row items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg mb-4 sm:mb-0 sm:mr-4"
                  />
                  <div className="flex-1 min-w-0 w-full">
                    <h3 className="font-semibold text-lg truncate">
                      {item.name}
                    </h3>
                    <p className="text-2xl font-bold text-primary mt-1">
                      {item.price.toFixed(2)} ج.م
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 mt-4 sm:mt-0">
                    {/* التحكم في الكمية */}
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-12 text-center font-medium">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                    {/* زر الحذف */}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
                <div className="px-4 pb-4 w-full flex justify-between items-center">
                  <p className="text-sm text-muted-foreground">
                    الإجمالي الفرعي: {(item.price * item.quantity).toFixed(2)}{" "}
                    ج.م
                  </p>
                </div>
              </Card>
            ))}

            <div className="flex flex-col sm:flex-row justify-between items-center pt-4 gap-2">
              <Button
                variant="outline"
                onClick={clearCart}
                className="w-full sm:w-auto"
              >
                مسح السلة
              </Button>
              <Link to="/products" className="w-full sm:w-auto">
                <Button variant="ghost" className="w-full sm:w-auto">
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </div>

          {/* ملخص الطلب */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8 w-full max-w-md mx-auto lg:mx-0">
              <CardHeader>
                <CardTitle>ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>الإجمالي الفرعي ({cart.itemCount} منتج)</span>
                  <span>{cart.total.toFixed(2)} ج.م</span>
                </div>
                <div className="flex justify-between">
                  <span>الشحن</span>
                  <span className="text-primary">
                    {cart.total >= 50 ? "مجاني" : "9.99 ج.م"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>الضريبة</span>
                  <span>{(cart.total * 0.08).toFixed(2)} ج.م</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>الإجمالي</span>
                    <span>
                      {(
                        cart.total +
                        (cart.total >= 50 ? 0 : 9.99) +
                        cart.total * 0.08
                      ).toFixed(2)}{" "}
                      ج.م
                    </span>
                  </div>
                </div>
                {cart.total < 50 && (
                  <Badge variant="secondary" className="w-full justify-center">
                    أضف {(50 - cart.total).toFixed(2)} ج.م للحصول على شحن مجاني
                  </Badge>
                )}
                <Button className="w-full" size="lg">
                  إتمام الشراء
                </Button>
                <p className="text-xs text-muted-foreground text-center">
                  عملية الدفع آمنة ومشفرة بمعايير الصناعة
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
