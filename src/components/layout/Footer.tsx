import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* معلومات الشركة */}
          <div className="space-y-4">
             <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-lg md:text-xl">
              H  P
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
            <p className="text-sm text-muted-foreground">
              شريكك الموثوق لمستلزمات السباكة الاحترافية. منتجات عالية الجودة للمقاولين والهواة.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
            </div>
          </div>

          {/* روابط سريعة */}
          <div className="space-y-4">
            <h3 className="font-semibold">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="text-muted-foreground hover:text-foreground transition-colors">
                  جميع المنتجات
                </Link>
              </li>
              <li>
                <Link to="/products/pipes" className="text-muted-foreground hover:text-foreground transition-colors">
                  أنابيب ووصلات
                </Link>
              </li>
              <li>
                <Link to="/products/faucets" className="text-muted-foreground hover:text-foreground transition-colors">
                  حنفيات وتركيبات
                </Link>
              </li>
              <li>
                <Link to="/products/tools" className="text-muted-foreground hover:text-foreground transition-colors">
                  أدوات يدوية
                </Link>
              </li>
            </ul>
          </div>

          {/* خدمة العملاء */}
          <div className="space-y-4">
            <h3 className="font-semibold">خدمة العملاء</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
                  اتصل بنا
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-muted-foreground hover:text-foreground transition-colors">
                  معلومات الشحن
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-muted-foreground hover:text-foreground transition-colors">
                  الاسترجاع والاستبدال
                </Link>
              </li>
              <li>
                <Link to="/warranty" className="text-muted-foreground hover:text-foreground transition-colors">
                  الضمان
                </Link>
              </li>
            </ul>
          </div>

          {/* ساعات العمل */}
          <div className="space-y-4">
            <h3 className="font-semibold">ساعات العمل</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <div>
                  <p>الاثنين-الجمعة: 7:00 صباحاً - 7:00 مساءً</p>
                  <p>السبت: 8:00 صباحاً - 6:00 مساءً</p>
                  <p>الأحد: 9:00 صباحاً - 5:00 مساءً</p>
                </div>
              </div>
              <div className="flex items-start space-x-2 mt-4">
                <MapPin className="h-4 w-4 mt-0.5" />
                <div>
                  <p>123 طريق الصناعة</p>
                  <p>مدينة التجارة، ST 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 بروبلومب لمستلزمات السباكة الاحترافية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;