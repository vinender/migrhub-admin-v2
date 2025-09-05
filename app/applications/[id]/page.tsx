'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/auth-context';
import axiosClient from '@/lib/api/axiosClient';
import DashboardLayout from '@/components/layout/DashboardLayout';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import toast from 'react-hot-toast';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  Edit2,
  DollarSign,
  Briefcase,
  GraduationCap,
  Home,
  Plane,
  Heart,
  RefreshCw
} from 'lucide-react';

const statusOptions = [
  { value: 'draft', label: 'Draft', color: 'bg-gray-500' },
  { value: 'submitted', label: 'Submitted', color: 'bg-blue-500' },
  { value: 'under_review', label: 'Under Review', color: 'bg-yellow-500' },
  { value: 'documents_requested', label: 'Documents Requested', color: 'bg-orange-500' },
  { value: 'documents_submitted', label: 'Documents Submitted', color: 'bg-indigo-500' },
  { value: 'approved', label: 'Approved', color: 'bg-green-500' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red-500' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-gray-700' }
];

const visaTypeIcons: any = {
  tourist: Plane,
  business: Briefcase,
  student: GraduationCap,
  work: Briefcase,
  permanent_residence: Home,
  family: Heart,
  transit: RefreshCw,
  medical: Heart,
  other: FileText
};

export default function ApplicationDetail() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [showStatusModal, setShowStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [statusNote, setStatusNote] = useState('');

  // Fetch application details
  const { data: applicationData, isLoading } = useQuery({
    queryKey: ['application', params.id],
    queryFn: async () => {
      const response = await axiosClient.get(`/applications/${params.id}`);
      return response.data;
    },
    enabled: !!params.id
  });

  // Update application status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({ status, note }: { status: string; note?: string }) => {
      const response = await axiosClient.put(`/applications/${params.id}/status`, { 
        status,
        reason: note
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['application', params.id] });
      toast.success('Application status updated successfully');
      setShowStatusModal(false);
      setNewStatus('');
      setStatusNote('');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  });

  const application = applicationData?.data;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'submitted':
        return <Clock className="h-5 w-5" />;
      case 'under_review':
        return <AlertCircle className="h-5 w-5" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5" />;
      case 'rejected':
        return <XCircle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    const option = statusOptions.find(opt => opt.value === status);
    return option?.color || 'bg-gray-500';
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleStatusUpdate = () => {
    if (!newStatus) return;
    
    updateStatusMutation.mutate({
      status: newStatus,
      note: statusNote
    });
  };

  if (isLoading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  if (!application) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="text-center py-12">
            <p className="text-gray-500">Application not found</p>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  const VisaIcon = visaTypeIcons[application.visaType] || FileText;

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Application {application.applicationNumber}
                </h1>
                <p className="text-gray-600 mt-1">
                  Submitted on {formatDate(application.submittedAt || application.createdAt)}
                </p>
              </div>
            </div>
            {(user?.role === 'admin' || user?.role === 'case_manager') && (
              <button
                onClick={() => {
                  setNewStatus(application.status);
                  setShowStatusModal(true);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
              >
                <Edit2 className="h-4 w-4" />
                <span>Update Status</span>
              </button>
            )}
          </div>

          {/* Status Bar */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-500">Current Status:</span>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white ${getStatusColor(application.status)}`}>
                  {getStatusIcon(application.status)}
                  <span className="ml-2 capitalize">
                    {application.status.replace(/_/g, ' ')}
                  </span>
                </span>
              </div>
              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <span>Priority: <strong className="text-gray-900 capitalize">{application.priority}</strong></span>
                {application.caseManager && (
                  <span>
                    Case Manager: <strong className="text-gray-900">
                      {application.caseManager.firstName} {application.caseManager.lastName}
                    </strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Applicant Information */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <User className="h-5 w-5 mr-2 text-gray-500" />
                    Applicant Information
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Full Name</label>
                      <p className="text-gray-900 font-medium">
                        {application.applicant.firstName} {application.applicant.lastName}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Email</label>
                      <p className="text-gray-900 font-medium flex items-center">
                        <Mail className="h-4 w-4 mr-1 text-gray-400" />
                        {application.applicant.email}
                      </p>
                    </div>
                    {application.applicant.phoneNumber && (
                      <div>
                        <label className="text-sm text-gray-500">Phone</label>
                        <p className="text-gray-900 font-medium flex items-center">
                          <Phone className="h-4 w-4 mr-1 text-gray-400" />
                          {application.applicant.phoneNumber}
                        </p>
                      </div>
                    )}
                    {application.personalInformation?.dateOfBirth && (
                      <div>
                        <label className="text-sm text-gray-500">Date of Birth</label>
                        <p className="text-gray-900 font-medium flex items-center">
                          <Calendar className="h-4 w-4 mr-1 text-gray-400" />
                          {new Date(application.personalInformation.dateOfBirth).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Visa Information */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <VisaIcon className="h-5 w-5 mr-2 text-gray-500" />
                    Visa Information
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-500">Visa Type</label>
                      <p className="text-gray-900 font-medium capitalize">
                        {application.visaType.replace(/_/g, ' ')}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Destination Country</label>
                      <p className="text-gray-900 font-medium flex items-center">
                        <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                        {application.destinationCountry}
                      </p>
                    </div>
                    {application.travelInformation?.intendedArrivalDate && (
                      <div>
                        <label className="text-sm text-gray-500">Intended Arrival Date</label>
                        <p className="text-gray-900 font-medium">
                          {new Date(application.travelInformation.intendedArrivalDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    {application.travelInformation?.intendedDepartureDate && (
                      <div>
                        <label className="text-sm text-gray-500">Intended Departure Date</label>
                        <p className="text-gray-900 font-medium">
                          {new Date(application.travelInformation.intendedDepartureDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                  {application.travelInformation?.purposeOfVisit && (
                    <div>
                      <label className="text-sm text-gray-500">Purpose of Visit</label>
                      <p className="text-gray-900 font-medium">
                        {application.travelInformation.purposeOfVisit}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Documents */}
              {application.documents && application.documents.length > 0 && (
                <div className="bg-white rounded-lg shadow">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-gray-500" />
                      Documents ({application.documents.length})
                    </h2>
                  </div>
                  <div className="p-6">
                    <div className="space-y-3">
                      {application.documents.map((doc: any) => (
                        <div key={doc._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm font-medium text-gray-900">{doc.documentType}</p>
                              <p className="text-xs text-gray-500">{doc.fileName}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${
                              doc.status === 'approved' ? 'bg-green-100 text-green-800' :
                              doc.status === 'rejected' ? 'bg-red-100 text-red-800' :
                              'bg-yellow-100 text-yellow-800'
                            }`}>
                              {doc.status}
                            </span>
                            <button className="text-blue-600 hover:text-blue-800">
                              <Download className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Payment Information */}
              {application.payment && (
                <div className="bg-white rounded-lg shadow">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                      <DollarSign className="h-5 w-5 mr-2 text-gray-500" />
                      Payment
                    </h2>
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Amount</span>
                      <span className="font-medium text-gray-900">
                        ${application.payment.amount}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Status</span>
                      <span className={`text-sm px-2 py-1 rounded-full ${
                        application.payment.status === 'completed' ? 'bg-green-100 text-green-800' :
                        application.payment.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {application.payment.status}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Timeline */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Activity Timeline</h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <Clock className="h-4 w-4 text-blue-600" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">Application submitted</p>
                        <p className="text-xs text-gray-500">
                          {formatDate(application.submittedAt || application.createdAt)}
                        </p>
                      </div>
                    </div>
                    {application.lastModified && (
                      <div className="flex space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                            <Edit2 className="h-4 w-4 text-gray-600" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">Last updated</p>
                          <p className="text-xs text-gray-500">
                            {formatDate(application.updatedAt)}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status Update Modal */}
          {showStatusModal && (
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-6 max-w-md w-full">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Update Application Status
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-2">
                      Application: {application.applicationNumber}
                    </p>
                    <p className="text-sm text-gray-500">
                      Applicant: {application.applicant.firstName} {application.applicant.lastName}
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      New Status
                    </label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Note (Optional)
                    </label>
                    <textarea
                      value={statusNote}
                      onChange={(e) => setStatusNote(e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Add a note about this status change..."
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => {
                        setShowStatusModal(false);
                        setNewStatus('');
                        setStatusNote('');
                      }}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleStatusUpdate}
                      disabled={updateStatusMutation.isPending}
                      className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {updateStatusMutation.isPending ? 'Updating...' : 'Update Status'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}