import { Heart } from 'lucide-react';

export default function CorporateFooter() {
  const currentYear = new Date().getFullYear();
  
  const getAppIdentifier = () => {
    if (typeof window !== 'undefined') {
      return encodeURIComponent(window.location.hostname);
    }
    return 'kpsservices';
  };

  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">KPS SERVICES & EQUIPMENT</h3>
            <p className="text-sm opacity-90 mb-2">Industrial Air Compressor Service Experts</p>
            <p className="text-sm opacity-90">Ajmer, Rajasthan, India</p>
            <p className="text-sm opacity-90 mt-4">10+ Years of Experience</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about-us" className="opacity-90 hover:opacity-100 transition-opacity">About Us</a></li>
              <li><a href="/services" className="opacity-90 hover:opacity-100 transition-opacity">Services</a></li>
              <li><a href="/amc-services" className="opacity-90 hover:opacity-100 transition-opacity">AMC Services</a></li>
              <li><a href="/filters-spare-parts" className="opacity-90 hover:opacity-100 transition-opacity">Filters & Spare Parts</a></li>
              <li><a href="/air-dryer-services" className="opacity-90 hover:opacity-100 transition-opacity">Air Dryer Services</a></li>
              <li><a href="/contact-us" className="opacity-90 hover:opacity-100 transition-opacity">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li className="opacity-90">
                <strong>Phone:</strong><br />
                <a href="tel:+917877878972" className="hover:opacity-100 transition-opacity">+91 7877878972</a>
              </li>
              <li className="opacity-90">
                <strong>Email:</strong><br />
                <a href="mailto:mukesh.rathore1004@gmail.com" className="hover:opacity-100 transition-opacity">mukesh.rathore1004@gmail.com</a>
              </li>
              <li className="opacity-90">
                <strong>Website:</strong><br />
                <span>kpsservices.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm">
          <p className="opacity-90">
            © {currentYear} KPS Services & Equipment. All rights reserved.
          </p>
          <p className="mt-2 opacity-90 flex items-center justify-center gap-1">
            Built with <Heart className="h-4 w-4 fill-current" /> using{' '}
            <a 
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${getAppIdentifier()}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-100 transition-opacity underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
