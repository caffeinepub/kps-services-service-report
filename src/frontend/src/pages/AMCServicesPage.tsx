import { Card, CardContent } from '@/components/ui/card';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { CheckCircle, Shield, Clock, TrendingUp, FileText, Wrench } from 'lucide-react';

export default function AMCServicesPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Annual Maintenance Contract (AMC)</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Comprehensive maintenance solutions to keep your air compressor systems running at peak efficiency
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">What is AMC?</h2>
            <p className="text-lg text-muted-foreground mb-4">
              Our Annual Maintenance Contract (AMC) service provides comprehensive, scheduled maintenance for your industrial air compressor systems. With over 10 years of experience, we ensure your equipment operates efficiently, reliably, and safely throughout the year.
            </p>
            <p className="text-lg text-muted-foreground">
              An AMC with KPS Services & Equipment means peace of mind, reduced downtime, extended equipment life, and optimized operational costs.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Benefits of Our AMC Service</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Preventive Maintenance</h3>
                <p className="text-muted-foreground text-sm">
                  Regular inspections and maintenance to prevent unexpected breakdowns and costly repairs
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Reduced Downtime</h3>
                <p className="text-muted-foreground text-sm">
                  Minimize production interruptions with scheduled maintenance and priority breakdown support
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Extended Equipment Life</h3>
                <p className="text-muted-foreground text-sm">
                  Proper maintenance extends the operational life of your compressor systems
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Detailed Reporting</h3>
                <p className="text-muted-foreground text-sm">
                  Comprehensive maintenance reports and performance tracking for your records
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Wrench className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Expert Technicians</h3>
                <p className="text-muted-foreground text-sm">
                  Skilled professionals with 10+ years of experience in air compressor maintenance
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cost Savings</h3>
                <p className="text-muted-foreground text-sm">
                  Predictable maintenance costs and reduced emergency repair expenses
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">What's Included in Our AMC</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Scheduled Preventive Maintenance</h3>
                  <p className="text-muted-foreground">
                    Regular maintenance visits as per manufacturer recommendations and your operational requirements
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Comprehensive Inspections</h3>
                  <p className="text-muted-foreground">
                    Thorough inspection of all compressor components, including air end, motor, coolers, and control systems
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Filter and Oil Changes</h3>
                  <p className="text-muted-foreground">
                    Regular replacement of air filters, oil filters, separators, and compressor oil using OEM quality products
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Performance Monitoring</h3>
                  <p className="text-muted-foreground">
                    Regular monitoring of compressor performance parameters and efficiency metrics
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Priority Breakdown Support</h3>
                  <p className="text-muted-foreground">
                    Priority response for emergency breakdowns with dedicated support team
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Detailed Service Reports</h3>
                  <p className="text-muted-foreground">
                    Comprehensive documentation of all maintenance activities, findings, and recommendations
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Technical Consultation</h3>
                  <p className="text-muted-foreground">
                    Expert advice on optimizing compressor performance and energy efficiency
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground text-center mb-8">
              Our AMC services are trusted by leading industrial facilities across various sectors
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Cement Plants</h3>
                  <p className="text-muted-foreground text-sm">
                    Specialized maintenance for cement manufacturing facilities with demanding operational requirements
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Chemical Plants</h3>
                  <p className="text-muted-foreground text-sm">
                    Safe and compliant maintenance services for chemical processing industries
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Sortex Plants</h3>
                  <p className="text-muted-foreground text-sm">
                    Precision maintenance for sorting facilities requiring consistent air quality
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg mb-2">Manufacturing Industries</h3>
                  <p className="text-muted-foreground text-sm">
                    Comprehensive AMC solutions for diverse manufacturing operations
                  </p>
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
            Ready to Secure Your Compressor's Performance?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today to discuss a customized AMC plan for your facility
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <Button size="lg" className="w-full sm:w-auto">
                Request AMC Quote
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
