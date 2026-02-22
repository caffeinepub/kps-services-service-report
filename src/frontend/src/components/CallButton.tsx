import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CallButton() {
  const phoneNumber = '+917877878972';

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="fixed bottom-6 right-6 z-40"
    >
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90"
      >
        <Phone className="h-6 w-6" />
        <span className="sr-only">Call us</span>
      </Button>
    </a>
  );
}
