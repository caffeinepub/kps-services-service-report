import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WhatsAppButton() {
  const phoneNumber = '917877878972';
  const message = encodeURIComponent('Hello, I would like to inquire about your air compressor services.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-40"
    >
      <Button
        size="icon"
        className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-shadow"
        style={{ backgroundColor: '#25D366' }}
      >
        <MessageCircle className="h-6 w-6 text-white" />
        <span className="sr-only">Contact us on WhatsApp</span>
      </Button>
    </a>
  );
}
