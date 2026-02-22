import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { FileCheck } from 'lucide-react';

export default function DeclarationSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl border-l-4 border-primary pl-3">
          7. Declaration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Alert>
          <FileCheck className="h-4 w-4" />
          <AlertDescription className="text-sm leading-relaxed">
            This is to certify that the above service activity has been completed as per machine 
            condition and site requirements. The equipment was checked and handed over in 
            satisfactory working condition (unless otherwise mentioned).
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
