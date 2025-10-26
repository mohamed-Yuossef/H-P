import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Truck, Shield, Clock, Phone } from "lucide-react";
import CategoryGrid from "@/components/CategoryGrid";
import ProductCard from "@/components/ProductCard";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-plumbing.jpg";
import productsData from "@/data/products.json";

// استخراج المنتجات المميزة من البيانات
const featuredProducts = productsData.filter((product) => product.featured);

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* قسم الهيرو */}
      <section className="relative bg-gradient-hero text-primary-foreground py-20 lg:py-32 overflow-hidden">
        {/* صورة الهيرو */}
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImage}
            alt="Professional plumbing supplies"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute  inset-0 bg-gradient-hero/90"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              مستلزمات احترافية
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              أفضل مستلزمات السباكة لكل مشروع
            </h1>
            <p className="text-xl mb-8 text-primary-foreground/90 leading-relaxed">
              من الإصلاحات المنزلية إلى التركيبات التجارية، نوفر الأدوات والمواد
              التي يثق بها المحترفون. تصفح مجموعتنا الشاملة من الأنابيب والوصلات
              والأدوات.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/products">
                <Button
                  size="lg"
                  variant="secondary"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  تسوق كل المنتجات
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-blue-500 dark:text-white border-primary-foreground/30  hover:bg-primary-foreground/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                اتصل للحصول على عرض سعر
              </Button>
            </div>
          </div>
        </div>

        {/* مؤشرات الثقة */}
        <div className="absolute md:bottom-8 left-0 right-0">
          <div className="container mx-auto px-4">
            <div className="md:grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex items-center justify-center space-x-2">
                <Truck className="md:h-5 md:w-5" />
                <span className="text-sm">شحن مجاني للطلبات فوق 50$</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Shield className="h-5 w-5" />
                <span className="text-sm">جودة احترافية مضمونة</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Clock className="h-5 w-5" />
                <span className="text-sm">شحن في نفس اليوم</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* شبكة التصنيفات */}
      <CategoryGrid />

      {/* المنتجات المميزة */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">منتجات مميزة</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              اكتشف أفضل منتجاتنا الموثوقة من قبل المحترفين في جميع أنحاء البلاد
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
                عرض كل المنتجات
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* لماذا تختارنا */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">لماذا تختار ProPlumb؟</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              نحن ملتزمون بتقديم أفضل المنتجات والخدمات في المجال
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">ضمان الجودة</h3>
              <p className="text-muted-foreground">
                جميع المنتجات مختبرة ومعتمدة وفقًا للمعايير الصناعية
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">توصيل سريع</h3>
              <p className="text-muted-foreground">
                شحن في نفس اليوم مع خيارات التوصيل في اليوم التالي
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">دعم الخبراء</h3>
              <p className="text-muted-foreground">
                فريقنا من محترفي السباكة جاهز لمساعدتك في أي استفسار
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
