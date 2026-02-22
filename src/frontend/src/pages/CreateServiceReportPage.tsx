import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { toast } from 'sonner';
import CompanyHeader from '../components/CompanyHeader';
import CustomerInfoForm from '../components/CustomerInfoForm';
import EquipmentDetailsForm from '../components/EquipmentDetailsForm';
import ServiceDocumentationForm from '../components/ServiceDocumentationForm';
import SparePartsTable from '../components/SparePartsTable';
import ObservationsForm from '../components/ObservationsForm';
import DeclarationSection from '../components/DeclarationSection';
import SignatureUpload from '../components/SignatureUpload';
import { Button } from '@/components/ui/button';
import { useCreateServiceReport } from '../hooks/useQueries';
import { ExternalBlob } from '../backend';
import { Loader2 } from 'lucide-react';

export interface CustomerInfo {
  customerName: string;
  plantAddress: string;
  contactPerson: string;
  mobileNumber: string;
  email: string;
  serviceDate: string;
}

export interface EquipmentDetails {
  compressorMake: string;
  modelNumber: string;
  serialNumber: string;
  loadingHours: string;
  runningHours: string;
}

export interface ServiceDocumentation {
  natureOfService: string;
  workExecutionReport: string;
}

export interface SparePart {
  partName: string;
  quantity: string;
  remarks: string;
}

export default function CreateServiceReportPage() {
  const navigate = useNavigate();
  const createReport = useCreateServiceReport();

  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    customerName: '',
    plantAddress: '',
    contactPerson: '',
    mobileNumber: '',
    email: '',
    serviceDate: new Date().toISOString(),
  });

  const [equipmentDetails, setEquipmentDetails] = useState<EquipmentDetails>({
    compressorMake: '',
    modelNumber: '',
    serialNumber: '',
    loadingHours: '',
    runningHours: '',
  });

  const [serviceDocumentation, setServiceDocumentation] = useState<ServiceDocumentation>({
    natureOfService: '',
    workExecutionReport: '',
  });

  const [spareParts, setSpareParts] = useState<SparePart[]>([
    { partName: '', quantity: '', remarks: '' },
  ]);

  const [observations, setObservations] = useState('');
  const [signatureBlob, setSignatureBlob] = useState<ExternalBlob | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerInfo.customerName.trim()) {
      toast.error('Please enter customer name');
      return;
    }

    if (!signatureBlob) {
      toast.error('Please upload a signature');
      return;
    }

    const reportId = `SR-${Date.now()}`;

    const customerData = JSON.stringify(customerInfo);
    const equipmentData = JSON.stringify(equipmentDetails);
    const serviceData = JSON.stringify(serviceDocumentation);
    const sparePartsData = JSON.stringify(spareParts);

    try {
      await createReport.mutateAsync({
        id: reportId,
        customerName: customerData,
        customerAddress: customerInfo.plantAddress,
        equipmentDetails: equipmentData,
        serviceDocumentation: serviceData,
        sparePartsUsed: sparePartsData,
        observations: observations,
        declaration: 'This is to certify that the above service activity has been completed as per machine condition and site requirements. The equipment was checked and handed over in satisfactory working condition (unless otherwise mentioned).',
        signaturePhoto: signatureBlob,
      });

      toast.success('Service report created successfully!');
      navigate({ to: '/service-reports' });
    } catch (error) {
      console.error('Error creating report:', error);
      toast.error('Failed to create service report');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <CompanyHeader />
      
      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">Create Service Report</h1>
          <Button
            variant="outline"
            onClick={() => navigate({ to: '/service-reports' })}
          >
            View All Reports
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <CustomerInfoForm data={customerInfo} onChange={setCustomerInfo} />
          <EquipmentDetailsForm data={equipmentDetails} onChange={setEquipmentDetails} />
          <ServiceDocumentationForm data={serviceDocumentation} onChange={setServiceDocumentation} />
          <SparePartsTable data={spareParts} onChange={setSpareParts} />
          <ObservationsForm data={observations} onChange={setObservations} />
          <DeclarationSection />
          <SignatureUpload onSignatureChange={setSignatureBlob} />

          <div className="flex justify-end gap-4 pt-6 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: '/service-reports' })}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createReport.isPending}>
              {createReport.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Report
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
