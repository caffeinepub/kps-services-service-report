import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import type { ServiceDocumentation } from '../pages/CreateServiceReportPage';

interface ServiceDocumentationFormProps {
  data: ServiceDocumentation;
  onChange: (data: ServiceDocumentation) => void;
}

export default function ServiceDocumentationForm({ data, onChange }: ServiceDocumentationFormProps) {
  const handleChange = (field: keyof ServiceDocumentation, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl border-l-4 border-primary pl-3">
            3. Nature of Service
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="natureOfService">Describe the nature of the service</Label>
            <Textarea
              id="natureOfService"
              value={data.natureOfService}
              onChange={(e) => handleChange('natureOfService', e.target.value)}
              placeholder="Enter the nature of service performed..."
              rows={4}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl border-l-4 border-primary pl-3">
            4. Work Execution Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="workExecutionReport">Work Done / Remarks</Label>
            <Textarea
              id="workExecutionReport"
              value={data.workExecutionReport}
              onChange={(e) => handleChange('workExecutionReport', e.target.value)}
              placeholder="Enter detailed work execution report and remarks..."
              rows={6}
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
