import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetServiceReport } from '../hooks/useQueries';
import CompanyHeader from '../components/CompanyHeader';
import CompanyFooter from '../components/CompanyFooter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ServiceReportViewPage() {
  const { id } = useParams({ from: '/service-reports/$id' });
  const navigate = useNavigate();
  const { data: report, isLoading } = useGetServiceReport(id);
  const [signatureUrl, setSignatureUrl] = useState<string>('');

  useEffect(() => {
    if (report?.signaturePhoto) {
      const url = report.signaturePhoto.getDirectURL();
      setSignatureUrl(url);
    }
  }, [report]);

  const parseData = (jsonString: string) => {
    try {
      return JSON.parse(jsonString);
    } catch {
      return {};
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateString;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <CompanyHeader />
        <main className="container mx-auto px-4 py-8 max-w-5xl">
          <Skeleton className="h-8 w-64 mb-8" />
          <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-1/3 mb-4" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-background">
        <CompanyHeader />
        <main className="container mx-auto px-4 py-8 max-w-5xl">
          <Card className="text-center py-12">
            <CardContent>
              <h2 className="text-2xl font-bold mb-4">Report Not Found</h2>
              <p className="text-muted-foreground mb-6">
                The service report you're looking for doesn't exist.
              </p>
              <Button onClick={() => navigate({ to: '/service-reports' })}>
                Back to Reports
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  const customerInfo = parseData(report.customerName);
  const equipmentDetails = parseData(report.equipmentDetails);
  const serviceDocumentation = parseData(report.serviceDocumentation);
  const spareParts = parseData(report.sparePartsUsed);

  return (
    <div className="min-h-screen bg-background">
      <div className="print:hidden">
        <CompanyHeader />
      </div>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6 flex items-center justify-between print:hidden">
          <Button variant="ghost" onClick={() => navigate({ to: '/service-reports' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Reports
          </Button>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            Print Report
          </Button>
        </div>

        <div className="hidden print:block mb-8">
          <CompanyHeader />
        </div>

        <div className="bg-card rounded-lg shadow-sm border print:shadow-none print:border-0">
          <div className="p-8 space-y-8">
            <div className="text-center border-b pb-4">
              <h1 className="text-2xl font-bold text-foreground">SERVICE REPORT</h1>
              <p className="text-sm text-muted-foreground mt-1">Report ID: {report.id}</p>
            </div>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                1. CUSTOMER INFORMATION
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Customer Name</p>
                  <p className="font-medium">{customerInfo.customerName || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Plant / Site Address</p>
                  <p className="font-medium">{customerInfo.plantAddress || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Contact Person</p>
                  <p className="font-medium">{customerInfo.contactPerson || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Mobile Number</p>
                  <p className="font-medium">{customerInfo.mobileNumber || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email ID</p>
                  <p className="font-medium">{customerInfo.email || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Service Date</p>
                  <p className="font-medium">{formatDate(customerInfo.serviceDate)}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                2. EQUIPMENT DETAILS
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Compressor Make</p>
                  <p className="font-medium">{equipmentDetails.compressorMake || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Model Number</p>
                  <p className="font-medium">{equipmentDetails.modelNumber || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Serial Number</p>
                  <p className="font-medium">{equipmentDetails.serialNumber || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Loading Hours</p>
                  <p className="font-medium">{equipmentDetails.loadingHours || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Running Hours</p>
                  <p className="font-medium">{equipmentDetails.runningHours || 'N/A'}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                3. NATURE OF SERVICE
              </h2>
              <p className="whitespace-pre-wrap">{serviceDocumentation.natureOfService || 'N/A'}</p>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                4. WORK EXECUTION REPORT
              </h2>
              <p className="whitespace-pre-wrap">{serviceDocumentation.workExecutionReport || 'N/A'}</p>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                5. SPARE PARTS / MATERIAL CONSUMED
              </h2>
              <div className="border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-3 font-semibold">Part Name</th>
                      <th className="text-left p-3 font-semibold">Quantity</th>
                      <th className="text-left p-3 font-semibold">Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.isArray(spareParts) && spareParts.length > 0 ? (
                      spareParts.map((part: any, index: number) => (
                        <tr key={index} className="border-t">
                          <td className="p-3">{part.partName || '-'}</td>
                          <td className="p-3">{part.quantity || '-'}</td>
                          <td className="p-3">{part.remarks || '-'}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="p-3 text-center text-muted-foreground">
                          No spare parts recorded
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                6. OBSERVATION & RECOMMENDATIONS
              </h2>
              <p className="whitespace-pre-wrap">{report.observations || 'N/A'}</p>
            </section>

            <section>
              <h2 className="text-lg font-bold mb-4 text-foreground border-l-4 border-primary pl-3">
                7. DECLARATION
              </h2>
              <p className="text-sm leading-relaxed">{report.declaration}</p>
            </section>

            <section>
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div>
                  <p className="text-sm font-semibold mb-4">Service Engineer</p>
                  {signatureUrl && (
                    <img
                      src={signatureUrl}
                      alt="Service Engineer Signature"
                      className="max-h-24 border rounded"
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold mb-4">Customer / Authorized Signatory</p>
                  <div className="h-24 border rounded bg-muted/20"></div>
                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="mt-8 print:block">
          <CompanyFooter />
        </div>
      </main>
    </div>
  );
}
