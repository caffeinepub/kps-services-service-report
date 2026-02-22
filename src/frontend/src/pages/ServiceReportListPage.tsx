import { useNavigate } from '@tanstack/react-router';
import { useGetAllServiceReports } from '../hooks/useQueries';
import CompanyHeader from '../components/CompanyHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { FileText, Plus } from 'lucide-react';

export default function ServiceReportListPage() {
  const navigate = useNavigate();
  const { data: reports, isLoading } = useGetAllServiceReports();

  const parseCustomerInfo = (customerData: string) => {
    try {
      return JSON.parse(customerData);
    } catch {
      return { customerName: 'Unknown', serviceDate: '' };
    }
  };

  const parseEquipmentDetails = (equipmentData: string) => {
    try {
      return JSON.parse(equipmentData);
    } catch {
      return { compressorMake: 'Unknown', modelNumber: '' };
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

  return (
    <div className="min-h-screen bg-background">
      <CompanyHeader />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Service Reports</h1>
            <p className="text-muted-foreground mt-1">View and manage all service reports</p>
          </div>
          <Button onClick={() => navigate({ to: '/service-reports/create' })}>
            <Plus className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-1/3" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : reports && reports.length > 0 ? (
          <div className="space-y-4">
            {reports.map((report) => {
              const customerInfo = parseCustomerInfo(report.customerName);
              const equipmentDetails = parseEquipmentDetails(report.equipmentDetails);
              
              return (
                <Card
                  key={report.id}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate({ to: `/service-reports/${report.id}` })}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{customerInfo.customerName}</CardTitle>
                          <p className="text-sm text-muted-foreground">Report ID: {report.id}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Service Date</p>
                        <p className="font-medium">{formatDate(customerInfo.serviceDate)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Compressor Make</p>
                        <p className="font-medium">{equipmentDetails.compressorMake}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Model</p>
                        <p className="font-medium">{equipmentDetails.modelNumber || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Location</p>
                        <p className="font-medium">{report.customerAddress || 'N/A'}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">No Service Reports Yet</h2>
              <p className="text-muted-foreground mb-6">
                Create your first service report to get started
              </p>
              <Button onClick={() => navigate({ to: '/service-reports/create' })}>
                <Plus className="mr-2 h-4 w-4" />
                Create Report
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
