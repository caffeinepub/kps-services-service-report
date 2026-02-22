import { ReactNode } from 'react';
import CorporateHeader from './CorporateHeader';
import CorporateFooter from './CorporateFooter';
import WhatsAppButton from './WhatsAppButton';
import CallButton from './CallButton';

interface CorporateLayoutProps {
  children: ReactNode;
}

export default function CorporateLayout({ children }: CorporateLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <CorporateHeader />
      <main className="flex-1">{children}</main>
      <CorporateFooter />
      <WhatsAppButton />
      <CallButton />
    </div>
  );
}
