import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, MapPin, Award, Users, Target } from 'lucide-react';

export default function AboutUsPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Your trusted partner for industrial air compressor service and maintenance solutions
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">KPS SERVICES & EQUIPMENT</h2>
            <p className="text-lg text-muted-foreground mb-4">
              KPS Services & Equipment is a leading industrial air compressor service and spare parts provider based in Ajmer, Rajasthan, India. We specialize in providing comprehensive solutions for industrial air compressor systems across various sectors.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              With over 10 years of experience in air end repair, overhauling, and Annual Maintenance Contract (AMC) services, we have built a reputation for reliability, technical expertise, and customer satisfaction.
            </p>
            <p className="text-lg text-muted-foreground">
              Our team of skilled technicians and engineers is dedicated to ensuring that your air compressor systems operate at peak efficiency, minimizing downtime and maximizing productivity for your business.
            </p>
          </div>
        </div>
      </section>

      {/* Key Information Cards */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">Location</h3>
                <p className="text-muted-foreground">
                  Ajmer, Rajasthan, India
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Strategically located to serve industrial facilities across Rajasthan and neighboring regions
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">Experience</h3>
                <p className="text-muted-foreground">
                  10+ Years in the Industry
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Proven expertise in air end repair, overhauling, and AMC services
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl mb-2">Business Type</h3>
                <p className="text-muted-foreground">
                  Industrial Air Compressor Service & Spare Parts Provider
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Comprehensive solutions for all your compressor needs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <Target className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Industries We Serve</h2>
            </div>
            <p className="text-lg text-muted-foreground mb-8">
              We have extensive experience serving a diverse range of industrial sectors, providing specialized air compressor solutions tailored to each industry's unique requirements.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Cement Plants</h3>
                  <p className="text-muted-foreground">
                    Reliable compressor service and maintenance for cement manufacturing facilities, ensuring continuous production operations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Chemical Plants</h3>
                  <p className="text-muted-foreground">
                    Safe and efficient air compressor solutions for chemical processing industries with strict safety standards.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Sortex Plants</h3>
                  <p className="text-muted-foreground">
                    Precision air compressor service for sorting and processing facilities requiring consistent air quality.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-1">Manufacturing Industries</h3>
                  <p className="text-muted-foreground">
                    Comprehensive air compressor support for various manufacturing operations and production lines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
            <p className="text-lg opacity-90 mb-8">
              At KPS Services & Equipment, we are committed to delivering exceptional service quality, technical expertise, and customer satisfaction. Our goal is to be your trusted partner in maintaining and optimizing your industrial air compressor systems.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 mt-12">
              <div>
                <h3 className="font-bold text-2xl mb-2">Quality</h3>
                <p className="opacity-90">OEM quality parts and professional workmanship</p>
              </div>
              <div>
                <h3 className="font-bold text-2xl mb-2">Reliability</h3>
                <p className="opacity-90">Dependable service you can count on</p>
              </div>
              <div>
                <h3 className="font-bold text-2xl mb-2">Expertise</h3>
                <p className="opacity-90">10+ years of industry experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
