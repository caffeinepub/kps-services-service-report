import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle, Award, TrendingUp, DollarSign, Clock } from 'lucide-react';

export default function FiltersSparePartsPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Industrial Compressor Filters & Consumables</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            OEM quality filters and spare parts for all major air compressor brands
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Best OEM Quality Products</h2>
              <p className="text-lg text-muted-foreground mb-4">
                We supply the best OEM quality industrial compressor filters and consumables to ensure optimal performance and longevity of your air compressor systems.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our products are suitable for all major brands including Atlas Copco, ELGi, Ingersoll Rand (IR), and other leading manufacturers.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">High Performance</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Long Life</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Reliable Quality</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Competitive Pricing</span>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="/assets/generated/filters-products.dim_800x600.png" 
                alt="Industrial Compressor Filters and Spare Parts" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Product Range</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Air Filter</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  High-efficiency air filters to protect your compressor from dust and contaminants
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• OEM quality materials</li>
                  <li>• Extended service life</li>
                  <li>• Optimal airflow</li>
                  <li>• All brands supported</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Oil Filter</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Premium oil filters for clean lubrication and extended compressor life
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Superior filtration</li>
                  <li>• Protects air end</li>
                  <li>• Reduces wear</li>
                  <li>• Reliable performance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Separator</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  High-performance oil separators for efficient oil-air separation
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Maximum efficiency</li>
                  <li>• Low pressure drop</li>
                  <li>• Reduces oil carryover</li>
                  <li>• Energy savings</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Oil Line Filter</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Precision oil line filters for clean oil circulation
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Fine filtration</li>
                  <li>• Protects components</li>
                  <li>• Extends oil life</li>
                  <li>• Prevents contamination</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Why Choose Our Products?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">High Performance</h3>
              <p className="text-muted-foreground text-sm">
                Superior filtration efficiency and optimal flow characteristics for maximum compressor performance
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Long Life</h3>
              <p className="text-muted-foreground text-sm">
                Extended service intervals reduce maintenance frequency and operational costs
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Reliable Quality</h3>
              <p className="text-muted-foreground text-sm">
                OEM quality standards ensure consistent performance and equipment protection
              </p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Competitive Pricing</h3>
              <p className="text-muted-foreground text-sm">
                Best value for money without compromising on quality or performance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compatible Brands */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Compatible with Major Brands</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our filters and spare parts are suitable for all major air compressor brands
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">Atlas Copco</h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">ELGi</h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">Ingersoll Rand</h3>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg">Other Brands</h3>
                </CardContent>
              </Card>
            </div>
            <p className="text-muted-foreground mt-8">
              And many other leading compressor manufacturers
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Filters or Spare Parts?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us for competitive pricing and fast delivery of OEM quality products
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <Button size="lg" className="w-full sm:w-auto">
                Request Quote
              </Button>
            </Link>
            <a href="tel:+917877878972">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Call +91 7877878972
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
