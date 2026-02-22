import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Wrench, Shield, Clock, Users, Award } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground">
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="/assets/generated/hero-compressor.dim_1920x800.png" 
            alt="Industrial Air Compressor Equipment" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Industrial Air Compressor Service Experts
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Professional service, maintenance, and spare parts for industrial air compressors in Ajmer, Rajasthan
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact-us">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Get a Quote
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                KPS SERVICES & EQUIPMENT
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                We are a leading industrial air compressor service and spare parts provider based in Ajmer, Rajasthan, India.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                With over 10 years of experience in air end repair, overhauling, and AMC services, we have established ourselves as trusted partners for industrial facilities across the region.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">10+ Years of Experience</h3>
                    <p className="text-muted-foreground">Proven expertise in air compressor service and maintenance</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Professional Team</h3>
                    <p className="text-muted-foreground">Skilled technicians with extensive industry knowledge</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Quality Service</h3>
                    <p className="text-muted-foreground">Committed to excellence in every project</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="/assets/generated/facility-interior.dim_1200x600.png" 
                alt="KPS Services Facility" 
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Target Clients */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Serving Major Industries
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We provide specialized air compressor services to various industrial sectors
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Wrench className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Cement Plants</h3>
                <p className="text-sm text-muted-foreground">Reliable compressor service for cement manufacturing</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Chemical Plants</h3>
                <p className="text-sm text-muted-foreground">Safe and efficient service for chemical industries</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Sortex Plants</h3>
                <p className="text-sm text-muted-foreground">Precision service for sorting facilities</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Manufacturing Industries</h3>
                <p className="text-sm text-muted-foreground">Comprehensive support for manufacturing operations</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Services Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive air compressor solutions for your industrial needs
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="/assets/generated/service-team-icon.dim_200x200.png" 
                  alt="AMC Services" 
                  className="h-20 w-20 mx-auto mb-4"
                />
                <h3 className="font-bold text-xl mb-3 text-center">Annual Maintenance Contract</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Comprehensive AMC services to keep your compressors running efficiently year-round
                </p>
                <Link to="/amc-services" className="block">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="/assets/generated/maintenance-icon.dim_200x200.png" 
                  alt="Repair Services" 
                  className="h-20 w-20 mx-auto mb-4"
                />
                <h3 className="font-bold text-xl mb-3 text-center">Air End Repair & Overhauling</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Expert repair and overhauling services to restore your equipment to peak performance
                </p>
                <Link to="/services" className="block">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <img 
                  src="/assets/generated/spare-parts-icon.dim_200x200.png" 
                  alt="Spare Parts" 
                  className="h-20 w-20 mx-auto mb-4"
                />
                <h3 className="font-bold text-xl mb-3 text-center">Filters & Spare Parts</h3>
                <p className="text-muted-foreground text-center mb-4">
                  OEM quality filters and spare parts for all major compressor brands
                </p>
                <Link to="/filters-spare-parts" className="block">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose KPS Services?
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Your trusted partner for industrial air compressor solutions
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="h-16 w-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">10+ Years Experience</h3>
              <p className="opacity-90">Proven track record in the industry</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">Quality Assurance</h3>
              <p className="opacity-90">OEM quality parts and professional service</p>
            </div>
            <div className="text-center">
              <div className="h-16 w-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="font-bold text-xl mb-2">24/7 Support</h3>
              <p className="opacity-90">Emergency breakdown service available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contact us today for professional air compressor service and maintenance solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact-us">
              <Button size="lg" className="w-full sm:w-auto">
                Contact Us Now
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
