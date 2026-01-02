/**
 * Custom React Hook for Vendor Data Management
 * 
 * This hook manages vendor data fetching and state management.
 * Currently uses mock data - will use API calls when backend is ready.
 */

import { useState, useEffect, useCallback } from 'react';
import { Vendor, VendorStatus } from '../types';
import { calculateCredibilityScore } from '../utils/helpers';

// Import mock data (will be replaced with API calls)
import { vendors as mockVendors } from '../data/mockData';

// UNCOMMENT WHEN BACKEND IS READY:
// import { 
//   fetchVendors, 
//   updateVendor, 
//   suspendVendors, 
//   banVendors, 
//   activateVendors 
// } from '../services/api';

interface UseVendorsReturn {
  vendors: Vendor[];
  loading: boolean;
  error: string | null;
  refreshVendors: () => Promise<void>;
  updateVendorData: (vendorId: string, updates: Partial<Vendor>) => Promise<void>;
  suspendVendorList: (vendorIds: string[], reason: string, days: number) => Promise<void>;
  banVendorList: (vendorIds: string[]) => Promise<void>;
  activateVendorList: (vendorIds: string[]) => Promise<void>;
}

export const useVendors = (): UseVendorsReturn => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize vendors with mock data
  useEffect(() => {
    loadVendors();
  }, []);

  const loadVendors = async () => {
    try {
      setLoading(true);
      setError(null);

      // CURRENTLY USING MOCK DATA
      // UNCOMMENT BELOW WHEN BACKEND IS READY:
      // const data = await fetchVendors();
      
      // Using mock data for now
      const data = mockVendors.map(v => ({
        ...v,
        credibilityScore: calculateCredibilityScore(v)
      }));

      setVendors(data);
    } catch (err: any) {
      console.error('Error loading vendors:', err);
      setError(err.message || 'Failed to load vendors');
      
      // Fallback to mock data on error
      const data = mockVendors.map(v => ({
        ...v,
        credibilityScore: calculateCredibilityScore(v)
      }));
      setVendors(data);
    } finally {
      setLoading(false);
    }
  };

  const refreshVendors = useCallback(async () => {
    await loadVendors();
  }, []);

  const updateVendorData = useCallback(async (vendorId: string, updates: Partial<Vendor>) => {
    try {
      // UNCOMMENT WHEN BACKEND IS READY:
      // const updatedVendor = await updateVendor(vendorId, updates);
      
      // Local update for now
      const updatedVendor = {
        ...vendors.find(v => v.id === vendorId)!,
        ...updates,
      };
      
      const vendorWithScore = {
        ...updatedVendor,
        credibilityScore: calculateCredibilityScore(updatedVendor as Vendor)
      };

      setVendors(prevVendors =>
        prevVendors.map(v => v.id === vendorId ? vendorWithScore as Vendor : v)
      );
    } catch (err: any) {
      console.error('Error updating vendor:', err);
      throw new Error(err.message || 'Failed to update vendor');
    }
  }, [vendors]);

  const suspendVendorList = useCallback(async (vendorIds: string[], reason: string, days: number) => {
    try {
      // UNCOMMENT WHEN BACKEND IS READY:
      // await suspendVendors(vendorIds, reason, days);
      
      // Local update for now
      setVendors(prevVendors =>
        prevVendors.map(v =>
          vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Suspended } : v
        )
      );
    } catch (err: any) {
      console.error('Error suspending vendors:', err);
      throw new Error(err.message || 'Failed to suspend vendors');
    }
  }, []);

  const banVendorList = useCallback(async (vendorIds: string[]) => {
    try {
      // UNCOMMENT WHEN BACKEND IS READY:
      // await banVendors(vendorIds);
      
      // Local update for now
      setVendors(prevVendors =>
        prevVendors.map(v =>
          vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Banned } : v
        )
      );
    } catch (err: any) {
      console.error('Error banning vendors:', err);
      throw new Error(err.message || 'Failed to ban vendors');
    }
  }, []);

  const activateVendorList = useCallback(async (vendorIds: string[]) => {
    try {
      // UNCOMMENT WHEN BACKEND IS READY:
      // await activateVendors(vendorIds);
      
      // Local update for now
      setVendors(prevVendors =>
        prevVendors.map(v =>
          vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Active } : v
        )
      );
    } catch (err: any) {
      console.error('Error activating vendors:', err);
      throw new Error(err.message || 'Failed to activate vendors');
    }
  }, []);

  return {
    vendors,
    loading,
    error,
    refreshVendors,
    updateVendorData,
    suspendVendorList,
    banVendorList,
    activateVendorList,
  };
};
