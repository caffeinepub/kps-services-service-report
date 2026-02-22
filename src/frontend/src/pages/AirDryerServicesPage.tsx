import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle, Users, Wrench, Settings, Shield, Droplets } from 'lucide-react';

export default function AirDryerServicesPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Refrigerated Air Dryer & Dryer Service</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Professional air dryer solutions for optimal moisture control in compressed air systems
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Complete Air Dryer Solutions</h2>
              <p className="text-lg text-muted-foreground mb-4">
                Moisture in compressed air can cause serious problems including corrosion, equipment damage, and product contamination. Our refrigerated air dryer services ensure your compressed air systems deliver clean, dry air consistently.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                With our professional dryer service team and reliable technical support, we provide comprehensive solutions for all your air drying needs.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Professional Service Team</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Installation Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Maintenance & Troubleshooting</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="font-semibold">Reliable Technical Support</span>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="/assets/generated/air-dryer-unit.dim_800x600.png" 
                alt="Refrigerated Air Dryer Unit" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Our Air Dryer Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Professional Dryer Service Team</h3>
                <p className="text-muted-foreground text-sm">
                  Our experienced technicians are trained in all aspects of refrigerated air dryer service, maintenance, and repair. We handle all major brands and models with expertise.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Installation Support</h3>
                <p className="text-muted-foreground text-sm">
                  Complete installation services for new air dryer systems. We ensure proper sizing, placement, and integration with your existing compressed air infrastructure.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Settings className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Maintenance & Troubleshooting</h3>
                <p className="text-muted-foreground text-sm">
                  Regular maintenance services to keep your air dryer operating efficiently. Expert troubleshooting and repair for any issues that arise.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Moisture Control Solutions</h3>
                <p className="text-muted-foreground text-sm">
                  Comprehensive moisture control solutions tailored to your specific application requirements. We ensure optimal dew point performance.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Reliable Technical Support</h3>
                <p className="text-muted-foreground text-sm">
                  Ongoing technical support and consultation to optimize your air dryer performance. We're here to help whenever you need us.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-3">Performance Optimization</h3>
                <p className="text-muted-foreground text-sm">
                  Regular performance checks and optimization to ensure your air dryer operates at peak efficiency, reducing energy costs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Air Dryers Are Important */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Why Air Dryers Are Essential</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Moisture in compressed air systems can cause significant problems and costs. A properly functioning air dryer is essential for:
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Preventing Corrosion</h3>
                  <p className="text-muted-foreground">
                    Moisture causes rust and corrosion in pipes, valves, and pneumatic equipment, leading to costly repairs and replacements
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Protecting Equipment</h3>
                  <p className="text-muted-foreground">
                    Dry air extends the life of pneumatic tools, cylinders, and other air-powered equipment
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Ensuring Product Quality</h3>
                  <p className="text-muted-foreground">
                    Moisture-free air is critical for many manufacturing processes and prevents product contamination
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Reducing Downtime</h3>
                  <p className="text-muted-foreground">
                    Proper air drying prevents freezing in outdoor lines and reduces maintenance-related production interruptions
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Energy Efficiency</h3>
                  <p className="text-muted-foreground">
                    Well-maintained air dryers operate more efficiently, reducing energy consumption and operational costs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Plans */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Air Dryer Maintenance Plans</h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Regular maintenance is key to reliable air dryer performance. We offer flexible maintenance plans to suit your needs.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-4">Preventive Maintenance</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Regular filter cleaning and replacement</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Refrigerant system inspection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Condensate drain maintenance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Performance testing and adjustment</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-xl mb-4">Emergency Service</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>24/7 emergency breakdown support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Rapid response troubleshooting</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>On-site repair capabilities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Spare parts availability</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Air Dryer Service or Installation?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact our professional team for reliable air dryer solutions and technical support
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <Button size="lg" className="w-full sm:w-auto">
                Request Service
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
