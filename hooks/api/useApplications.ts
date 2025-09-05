import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosClient from '@/lib/api/axiosClient';

// Types
export interface Application {
  _id: string;
  applicationNumber: string;
  applicant: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  visaType: string;
  destinationCountry: string;
  status: string;
  priority: string;
  submittedAt: string;
  createdAt: string;
  updatedAt: string;
}

// Fetch applications
export const useApplications = (filters?: {
  status?: string;
  visaType?: string;
  search?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: ['applications', filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.visaType) params.append('visaType', filters.visaType);
      if (filters?.search) params.append('search', filters.search);
      if (filters?.page) params.append('page', filters.page.toString());
      if (filters?.limit) params.append('limit', filters.limit.toString());

      const response = await axiosClient.get(`/applications?${params.toString()}`);
      return response.data;
    },
  });
};

// Fetch single application
export const useApplication = (id: string) => {
  return useQuery({
    queryKey: ['application', id],
    queryFn: async () => {
      const response = await axiosClient.get(`/applications/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Update application status
export const useUpdateApplicationStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await axiosClient.patch(`/applications/${id}/status`, { status });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};

// Assign case manager
export const useAssignCaseManager = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ applicationId, caseManagerId }: { applicationId: string; caseManagerId: string }) => {
      const response = await axiosClient.patch(`/applications/${applicationId}/assign`, { caseManagerId });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};