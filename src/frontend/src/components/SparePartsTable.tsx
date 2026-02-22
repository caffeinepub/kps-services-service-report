import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import type { SparePart } from '../pages/CreateServiceReportPage';

interface SparePartsTableProps {
  data: SparePart[];
  onChange: (data: SparePart[]) => void;
}

export default function SparePartsTable({ data, onChange }: SparePartsTableProps) {
  const handleAddRow = () => {
    onChange([...data, { partName: '', quantity: '', remarks: '' }]);
  };

  const handleRemoveRow = (index: number) => {
    if (data.length > 1) {
      onChange(data.filter((_, i) => i !== index));
    }
  };

  const handleChange = (index: number, field: keyof SparePart, value: string) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    onChange(newData);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl border-l-4 border-primary pl-3">
            5. Spare Parts / Material Consumed
          </CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={handleAddRow}>
            <Plus className="h-4 w-4 mr-2" />
            Add Row
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="text-left p-3 font-semibold">Part Name</th>
                <th className="text-left p-3 font-semibold w-32">Quantity</th>
                <th className="text-left p-3 font-semibold">Remarks</th>
                <th className="w-16"></th>
              </tr>
            </thead>
            <tbody>
              {data.map((part, index) => (
                <tr key={index} className="border-t">
                  <td className="p-2">
                    <Input
                      value={part.partName}
                      onChange={(e) => handleChange(index, 'partName', e.target.value)}
                      placeholder="Part name"
                      className="border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      type="number"
                      value={part.quantity}
                      onChange={(e) => handleChange(index, 'quantity', e.target.value)}
                      placeholder="Qty"
                      min="0"
                      className="border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="p-2">
                    <Input
                      value={part.remarks}
                      onChange={(e) => handleChange(index, 'remarks', e.target.value)}
                      placeholder="Remarks"
                      className="border-0 focus-visible:ring-0"
                    />
                  </td>
                  <td className="p-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveRow(index)}
                      disabled={data.length === 1}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
