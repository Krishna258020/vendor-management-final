/**
 * Main Application Component - Vendor Management System
 * 
 * This app manages vendors with features like:
 * - Vendor dashboard and profiles
 * - Trek management
 * - Wallet and transactions
 * - Disputes and support tickets
 * - Notifications and audit logs
 * 
 * BACKEND CONNECTION:
 * Currently using mock data from /src/data/mockData.ts
 * To connect to Node.js + MySQL backend:
 * 1. Ensure backend is running and accessible
 * 2. Update REACT_APP_BACKEND_URL in .env file
 * 3. Uncomment the useVendors hook in this file (line 30)
 * 4. Comment out the mock data implementation (lines 32-50)
 * 5. API calls are ready in /src/services/api.ts
 */

import React, { useState } from 'react';
import { VendorsDashboard } from './components/VendorsDashboard';
import { VendorProfile } from './components/VendorProfile';
import { Vendor, VendorStatus } from './types';
import { Header } from './components/Header';
import { Toast, ToastType } from './components/ui/Toast';
import { calculateCredibilityScore } from './utils/helpers';

// ============= OPTION 1: USE CUSTOM HOOK (UNCOMMENT WHEN BACKEND IS READY) =============
// import { useVendors } from './hooks/useVendors';

// ============= OPTION 2: USE MOCK DATA (CURRENT - COMMENT OUT WHEN BACKEND IS READY) =============
import { vendors as initialVendors } from './data/mockData';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard'>('dashboard');
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  
  // ============= WHEN BACKEND IS READY, REPLACE THIS SECTION =============
  // STEP 1: Comment out this entire section (lines 38-50)
  // Initialize vendors with mock data and recalculated credibility scores
  const [vendors, setVendors] = useState<Vendor[]>(() => 
    initialVendors.map(v => ({
      ...v,
      credibilityScore: calculateCredibilityScore(v)
    }))
  );

  // Mock implementation - will be replaced by useVendors hook
  const loading = false;
  const error = null;
  // ============= END OF MOCK DATA SECTION =============

  // STEP 2: Uncomment this line when backend is ready
  // const { vendors, loading, error, updateVendorData, suspendVendorList, banVendorList, activateVendorList } = useVendors();

  const [toast, setToast] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
    message: '',
    type: 'info',
    isVisible: false,
  });

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const closeToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  const handleSelectVendor = (vendor: Vendor) => {
    setSelectedVendor(vendor);
  };

  const handleBackToList = () => {
    setSelectedVendor(null);
  };

  // ============= VENDOR STATUS HANDLERS =============
  // These functions use local state for now
  // When backend is ready, they will use the hook functions: suspendVendorList, banVendorList, activateVendorList
  
  const handleSuspendVendors = async (vendorIds: string[], reason: string, days: number) => {
    try {
      // WHEN BACKEND IS READY: Use this instead
      // await suspendVendorList(vendorIds, reason, days);
      
      // MOCK IMPLEMENTATION (REMOVE WHEN BACKEND IS READY)
      const newVendors = vendors.map(v =>
        vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Suspended } : v
      );
      setVendors(newVendors);
      
      if (selectedVendor && vendorIds.includes(selectedVendor.id)) {
        setSelectedVendor(prev => prev ? { ...prev, status: VendorStatus.Suspended } : null);
      }
      
      showToast(`Successfully suspended ${vendorIds.length} vendor(s).`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to suspend vendors', 'error');
    }
  };

  const handleBanVendors = async (vendorIds: string[]) => {
    try {
      // WHEN BACKEND IS READY: Use this instead
      // await banVendorList(vendorIds);
      
      // MOCK IMPLEMENTATION (REMOVE WHEN BACKEND IS READY)
      const newVendors = vendors.map(v =>
        vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Banned } : v
      );
      setVendors(newVendors);
      
      if (selectedVendor && vendorIds.includes(selectedVendor.id)) {
        setSelectedVendor(prev => prev ? { ...prev, status: VendorStatus.Banned } : null);
      }
      
      showToast(`Successfully banned ${vendorIds.length} vendor(s).`, 'error');
    } catch (err: any) {
      showToast(err.message || 'Failed to ban vendors', 'error');
    }
  };

  const handleActivateVendors = async (vendorIds: string[]) => {
    try {
      // WHEN BACKEND IS READY: Use this instead
      // await activateVendorList(vendorIds);
      
      // MOCK IMPLEMENTATION (REMOVE WHEN BACKEND IS READY)
      const newVendors = vendors.map(v =>
        vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Active } : v
      );
      setVendors(newVendors);
      
      if (selectedVendor && vendorIds.includes(selectedVendor.id)) {
        setSelectedVendor(prev => prev ? { ...prev, status: VendorStatus.Active } : null);
      }
      
      showToast(`Successfully reactivated ${vendorIds.length} vendor(s).`, 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to activate vendors', 'error');
    }
  };

  const handleUpdateVendor = async (updatedVendor: Vendor) => {
    try {
      // WHEN BACKEND IS READY: Use this instead
      // await updateVendorData(updatedVendor.id, updatedVendor);
      
      // MOCK IMPLEMENTATION (REMOVE WHEN BACKEND IS READY)
      const vendorWithScore = {
        ...updatedVendor,
        credibilityScore: calculateCredibilityScore(updatedVendor)
      };

      const newVendors = vendors.map(v => v.id === updatedVendor.id ? vendorWithScore : v);
      setVendors(newVendors);
      
      if (selectedVendor && selectedVendor.id === updatedVendor.id) {
        setSelectedVendor(vendorWithScore);
      }
      
      showToast('Vendor updated successfully', 'success');
    } catch (err: any) {
      showToast(err.message || 'Failed to update vendor', 'error');
    }
  };

  const handleNavigate = (view: 'dashboard') => {
    setCurrentView(view);
    setSelectedVendor(null);
  };

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading vendors...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <p className="text-xl text-gray-800 font-semibold">Error Loading Data</p>
          <p className="text-gray-600 mt-2">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <Header currentView={currentView} onNavigate={handleNavigate} />
      <main className="p-4 sm:p-6 lg:p-8">
        {selectedVendor ? (
          <VendorProfile 
            vendor={selectedVendor} 
            onBack={handleBackToList}
            onSuspend={handleSuspendVendors}
            onBan={handleBanVendors}
            onActivate={handleActivateVendors}
            onUpdate={handleUpdateVendor}
            showToast={showToast}
          />
        ) : (
          <VendorsDashboard 
            vendors={vendors} 
            onSelectVendor={handleSelectVendor}
            onSuspend={handleSuspendVendors}
            onBan={handleBanVendors}
            onActivate={handleActivateVendors}
          />
        )}
      </main>
      <Toast 
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={closeToast}
      />
    </div>
  );
};

export default App;
