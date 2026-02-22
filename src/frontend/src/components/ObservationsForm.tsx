import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface ObservationsFormProps {
  data: string;
  onChange: (data: string) => void;
}

export default function ObservationsForm({ data, onChange }: ObservationsFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl border-l-4 border-primary pl-3">
          6. Observation & Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <Label htmlFor="observations">Future maintenance suggestions / observations</Label>
          <Textarea
            id="observations"
            value={data}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Enter observations and recommendations for future maintenance..."
            rows={5}
          />
        </div>
      </CardContent>
    </Card>
  );
}
