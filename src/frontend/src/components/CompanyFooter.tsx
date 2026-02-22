import { Check } from 'lucide-react';

export default function CompanyFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'kps-services';

  return (
    <footer className="bg-stone-100 dark:bg-stone-900 border-t mt-12 print:mt-8">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-stone-800 dark:text-stone-200 mb-4">
            ⭐ WHY KPS SERVICES AND EQUIPMENT?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <Check className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-stone-700 dark:text-stone-300">10+ Years Industrial Experience</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-stone-700 dark:text-stone-300">Trusted in Cement, Sortex & Chemical Plants</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-stone-700 dark:text-stone-300">Specialist in Air End Repair & Overhauling</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <span className="text-stone-700 dark:text-stone-300">Multi-Brand Expertise</span>
            </div>
          </div>
        </div>
        
        <div className="border-t pt-4 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} KPS Services and Equipment. All rights reserved. | Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
