import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { EquipmentDetails } from '../pages/CreateServiceReportPage';

interface EquipmentDetailsFormProps {
  data: EquipmentDetails;
  onChange: (data: EquipmentDetails) => void;
}

export default function EquipmentDetailsForm({ data, onChange }: EquipmentDetailsFormProps) {
  const handleChange = (field: keyof EquipmentDetails, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl border-l-4 border-primary pl-3">
          2. Equipment Details
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="compressorMake">Compressor Make</Label>
            <Input
              id="compressorMake"
              value={data.compressorMake}
              onChange={(e) => handleChange('compressorMake', e.target.value)}
              placeholder="Enter compressor make"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="modelNumber">Model Number</Label>
            <Input
              id="modelNumber"
              value={data.modelNumber}
              onChange={(e) => handleChange('modelNumber', e.target.value)}
              placeholder="Enter model number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="serialNumber">Serial Number</Label>
            <Input
              id="serialNumber"
              value={data.serialNumber}
              onChange={(e) => handleChange('serialNumber', e.target.value)}
              placeholder="Enter serial number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="loadingHours">Loading Hours</Label>
            <Input
              id="loadingHours"
              type="number"
              value={data.loadingHours}
              onChange={(e) => handleChange('loadingHours', e.target.value)}
              placeholder="Enter loading hours"
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="runningHours">Running Hours</Label>
            <Input
              id="runningHours"
              type="number"
              value={data.runningHours}
              onChange={(e) => handleChange('runningHours', e.target.value)}
              placeholder="Enter running hours"
              min="0"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
