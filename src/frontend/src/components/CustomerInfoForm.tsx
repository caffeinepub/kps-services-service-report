import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CustomerInfo } from '../pages/CreateServiceReportPage';

interface CustomerInfoFormProps {
  data: CustomerInfo;
  onChange: (data: CustomerInfo) => void;
}

export default function CustomerInfoForm({ data, onChange }: CustomerInfoFormProps) {
  const handleChange = (field: keyof CustomerInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const formatDateForInput = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toISOString().slice(0, 16);
    } catch {
      return new Date().toISOString().slice(0, 16);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl border-l-4 border-primary pl-3">
          1. Customer Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="customerName">Customer Name *</Label>
            <Input
              id="customerName"
              value={data.customerName}
              onChange={(e) => handleChange('customerName', e.target.value)}
              placeholder="Enter customer name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="plantAddress">Plant / Site Address</Label>
            <Input
              id="plantAddress"
              value={data.plantAddress}
              onChange={(e) => handleChange('plantAddress', e.target.value)}
              placeholder="Enter plant or site address"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contactPerson">Contact Person Name</Label>
            <Input
              id="contactPerson"
              value={data.contactPerson}
              onChange={(e) => handleChange('contactPerson', e.target.value)}
              placeholder="Enter contact person name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="mobileNumber">Mobile Number</Label>
            <Input
              id="mobileNumber"
              type="tel"
              value={data.mobileNumber}
              onChange={(e) => handleChange('mobileNumber', e.target.value)}
              placeholder="+91 XXXXXXXXXX"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email ID</Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="email@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="serviceDate">Service Date</Label>
            <Input
              id="serviceDate"
              type="datetime-local"
              value={formatDateForInput(data.serviceDate)}
              onChange={(e) => handleChange('serviceDate', new Date(e.target.value).toISOString())}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
