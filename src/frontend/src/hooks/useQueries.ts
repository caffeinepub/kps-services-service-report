import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { ServiceReport } from '../backend';
import { ExternalBlob } from '../backend';

export function useGetAllServiceReports() {
  const { actor, isFetching } = useActor();

  return useQuery<ServiceReport[]>({
    queryKey: ['serviceReports'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServiceReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetServiceReport(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<ServiceReport | null>({
    queryKey: ['serviceReport', id],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getServiceReport(id);
      } catch (error) {
        console.error('Error fetching service report:', error);
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateServiceReport() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      id: string;
      customerName: string;
      customerAddress: string;
      equipmentDetails: string;
      serviceDocumentation: string;
      sparePartsUsed: string;
      observations: string;
      declaration: string;
      signaturePhoto: ExternalBlob;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createServiceReport(
        data.id,
        data.customerName,
        data.customerAddress,
        data.equipmentDetails,
        data.serviceDocumentation,
        data.sparePartsUsed,
        data.observations,
        data.declaration,
        data.signaturePhoto
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['serviceReports'] });
    },
  });
}
