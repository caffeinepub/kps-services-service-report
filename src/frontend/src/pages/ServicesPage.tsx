import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Wrench, Settings, AlertCircle, ClipboardCheck, Package } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Comprehensive air compressor solutions for industrial facilities
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* AMC Service */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <ClipboardCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-3">Annual Maintenance Contract (AMC)</h3>
                <p className="text-muted-foreground mb-4">
                  Comprehensive annual maintenance contracts to ensure your air compressor systems operate efficiently throughout the year. Regular inspections, preventive maintenance, and priority support.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Scheduled preventive maintenance</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Regular performance monitoring</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Priority breakdown support</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Cost-effective maintenance planning</span>
                  </li>
                </ul>
                <Link to="/amc-services">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Air End Repair */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-3">Air End Repair & Overhauling</h3>
                <p className="text-muted-foreground mb-4">
                  Expert air end repair and complete overhauling services to restore your compressor to optimal performance. Our technicians handle all major brands with precision and care.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Complete air end disassembly and inspection</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Rotor and bearing replacement</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Performance testing and calibration</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Extended equipment lifespan</span>
                  </li>
                </ul>
                <Link to="/contact-us">
                  <Button variant="outline" className="w-full">Get Quote</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Breakdown Service */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <AlertCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-3">Compressor Breakdown Service</h3>
                <p className="text-muted-foreground mb-4">
                  24/7 emergency breakdown service to minimize downtime and get your operations back on track quickly. Rapid response team with mobile service capabilities.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>24/7 emergency response</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Rapid fault diagnosis</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>On-site repair capabilities</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Minimize production downtime</span>
                  </li>
                </ul>
                <a href="tel:+917877878972">
                  <Button variant="outline" className="w-full">Call Now</Button>
                </a>
              </CardContent>
            </Card>

            {/* Preventive Maintenance */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Settings className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-3">Preventive Maintenance Supervision</h3>
                <p className="text-muted-foreground mb-4">
                  Professional supervision and execution of preventive maintenance programs to ensure optimal compressor performance and prevent unexpected failures.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Customized maintenance schedules</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Performance monitoring and analysis</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Detailed maintenance reports</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Proactive issue identification</span>
                  </li>
                </ul>
                <Link to="/contact-us">
                  <Button variant="outline" className="w-full">Get Quote</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Spare Parts */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Package className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-2xl mb-3">Spare Parts Supply</h3>
                <p className="text-muted-foreground mb-4">
                  Genuine OEM quality spare parts for all major air compressor brands. Fast delivery and competitive pricing to keep your operations running smoothly.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>OEM quality parts</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>All major brands supported</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Competitive pricing</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Fast delivery service</span>
                  </li>
                </ul>
                <Link to="/filters-spare-parts">
                  <Button variant="outline" className="w-full">View Products</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Air Dryer Services */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="h-16 w-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <img 
                    src="/assets/generated/air-dryer-unit.dim_800x600.png" 
                    alt="Air Dryer Services" 
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <h3 className="font-bold text-2xl mb-3">Refrigerated Air Dryer Services</h3>
                <p className="text-muted-foreground mb-4">
                  Professional air dryer installation, maintenance, and troubleshooting services to ensure optimal moisture control in your compressed air systems.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Professional installation support</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Regular maintenance service</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Troubleshooting and repairs</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <span className="text-primary mt-1">•</span>
                    <span>Moisture control solutions</span>
                  </li>
                </ul>
                <Link to="/air-dryer-services">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Need Professional Air Compressor Service?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your requirements and get a customized service solution
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <Button size="lg" className="w-full sm:w-auto">
                Request a Quote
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
