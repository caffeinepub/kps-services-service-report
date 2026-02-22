import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export default function CorporateHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about-us' },
    { name: 'Services', path: '/services' },
    { name: 'AMC Services', path: '/amc-services' },
    { name: 'Filters & Spare Parts', path: '/filters-spare-parts' },
    { name: 'Air Dryer Services', path: '/air-dryer-services' },
    { name: 'Contact Us', path: '/contact-us' },
  ];

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    navigate({ to: path });
  };

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="hidden md:flex items-center justify-end py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center gap-6">
            <a href="tel:+917877878972" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span>+91 7877878972</span>
            </a>
            <a href="mailto:mukesh.rathore1004@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" />
              <span>mukesh.rathore1004@gmail.com</span>
            </a>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo and company name */}
          <Link to="/" className="flex items-center gap-3">
            <img 
              src="/assets/generated/kps-logo.dim_200x200.png" 
              alt="KPS Services & Equipment Logo" 
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-primary">KPS SERVICES & EQUIPMENT</h1>
              <p className="text-xs md:text-sm text-muted-foreground">Industrial Air Compressor Service Experts</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                activeProps={{
                  className: 'text-primary bg-secondary',
                }}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-4 mt-8">
                <div className="flex items-center gap-3 pb-4 border-b border-border">
                  <img 
                    src="/assets/generated/kps-logo.dim_200x200.png" 
                    alt="KPS Services & Equipment Logo" 
                    className="h-10 w-10 object-contain"
                  />
                  <div>
                    <h2 className="font-bold text-primary">KPS SERVICES</h2>
                    <p className="text-xs text-muted-foreground">Air Compressor Experts</p>
                  </div>
                </div>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <button
                      key={link.path}
                      onClick={() => handleNavClick(link.path)}
                      className="text-left px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-secondary rounded-md transition-colors"
                    >
                      {link.name}
                    </button>
                  ))}
                </nav>
                <div className="flex flex-col gap-3 pt-4 border-t border-border">
                  <a href="tel:+917877878972" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Phone className="h-4 w-4" />
                    <span>+91 7877878972</span>
                  </a>
                  <a href="mailto:mukesh.rathore1004@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Mail className="h-4 w-4" />
                    <span>mukesh.rathore1004@gmail.com</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
