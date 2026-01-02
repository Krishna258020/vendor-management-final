/**
 * API Service Layer for Vendor Management System
 * 
 * This file contains all API calls to the Node.js + MySQL backend.
 * Currently commented out - uncomment when backend is ready.
 * 
 * Backend should use /api prefix for all endpoints
 * Example: GET /api/vendors, POST /api/vendors/:id/suspend
 */

import axios from 'axios';
import { Vendor, VendorStatus } from '../types';

// Get backend URL from environment variable
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// Add request interceptor for authentication (if needed later)
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token here when authentication is implemented
    // const token = localStorage.getItem('authToken');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error:', error.message);
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// ==================== VENDOR APIs ====================

/**
 * Fetch all vendors from backend
 * GET /api/vendors
 */
export const fetchVendors = async (): Promise<Vendor[]> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get('/vendors');
  // return response.data;
  
  // Currently using mock data
  throw new Error('Backend not connected - using mock data');
};

/**
 * Fetch single vendor by ID
 * GET /api/vendors/:id
 */
export const fetchVendorById = async (vendorId: string): Promise<Vendor> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Update vendor details
 * PUT /api/vendors/:id
 */
export const updateVendor = async (vendorId: string, updates: Partial<Vendor>): Promise<Vendor> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.put(`/vendors/${vendorId}`, updates);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Suspend vendor(s)
 * POST /api/vendors/suspend
 * Body: { vendorIds: string[], reason: string, days: number }
 */
export const suspendVendors = async (vendorIds: string[], reason: string, days: number): Promise<void> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // await apiClient.post('/vendors/suspend', { vendorIds, reason, days });
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Ban vendor(s)
 * POST /api/vendors/ban
 * Body: { vendorIds: string[] }
 */
export const banVendors = async (vendorIds: string[]): Promise<void> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // await apiClient.post('/vendors/ban', { vendorIds });
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Activate vendor(s)
 * POST /api/vendors/activate
 * Body: { vendorIds: string[] }
 */
export const activateVendors = async (vendorIds: string[]): Promise<void> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // await apiClient.post('/vendors/activate', { vendorIds });
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Update vendor status
 * PATCH /api/vendors/:id/status
 * Body: { status: VendorStatus }
 */
export const updateVendorStatus = async (vendorId: string, status: VendorStatus): Promise<void> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // await apiClient.patch(`/vendors/${vendorId}/status`, { status });
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== TREK APIs ====================

/**
 * Fetch all treks for a vendor
 * GET /api/vendors/:vendorId/treks
 */
export const fetchVendorTreks = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/treks`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Fetch trek details by ID
 * GET /api/treks/:trekId
 */
export const fetchTrekById = async (trekId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/treks/${trekId}`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== WALLET APIs ====================

/**
 * Fetch vendor wallet details
 * GET /api/vendors/:vendorId/wallet
 */
export const fetchVendorWallet = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/wallet`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Process withdrawal request
 * POST /api/wallet/withdraw
 * Body: { vendorId: string, amount: number }
 */
export const processWithdrawal = async (vendorId: string, amount: number) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.post('/wallet/withdraw', { vendorId, amount });
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Update withdrawal status
 * PATCH /api/wallet/withdrawals/:withdrawalId
 * Body: { status: 'Paid' | 'Rejected' | 'Processing' }
 */
export const updateWithdrawalStatus = async (withdrawalId: string, status: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.patch(`/wallet/withdrawals/${withdrawalId}`, { status });
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== DISPUTE APIs ====================

/**
 * Fetch all disputes for a vendor
 * GET /api/vendors/:vendorId/disputes
 */
export const fetchVendorDisputes = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/disputes`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Update dispute status
 * PATCH /api/disputes/:disputeId
 * Body: { status: string, resolution?: string }
 */
export const updateDisputeStatus = async (disputeId: string, status: string, resolution?: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.patch(`/disputes/${disputeId}`, { status, resolution });
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== SUPPORT TICKET APIs ====================

/**
 * Fetch all support tickets for a vendor
 * GET /api/vendors/:vendorId/tickets
 */
export const fetchVendorTickets = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/tickets`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Update support ticket
 * PATCH /api/tickets/:ticketId
 * Body: { status: string, lastComment?: string }
 */
export const updateSupportTicket = async (ticketId: string, status: string, lastComment?: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.patch(`/tickets/${ticketId}`, { status, lastComment });
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== COUPON APIs ====================

/**
 * Fetch all coupons for a vendor
 * GET /api/vendors/:vendorId/coupons
 */
export const fetchVendorCoupons = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/coupons`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Create new coupon
 * POST /api/coupons
 * Body: Coupon details
 */
export const createCoupon = async (couponData: any) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.post('/coupons', couponData);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== NOTIFICATION APIs ====================

/**
 * Fetch notifications for a vendor
 * GET /api/vendors/:vendorId/notifications
 */
export const fetchVendorNotifications = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/notifications`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Send notification to vendor
 * POST /api/notifications
 * Body: { vendorId: string, type: string, message: string }
 */
export const sendNotification = async (vendorId: string, type: string, message: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.post('/notifications', { vendorId, type, message });
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== AUDIT LOG APIs ====================

/**
 * Fetch audit logs for a vendor
 * GET /api/vendors/:vendorId/audit-logs
 */
export const fetchVendorAuditLogs = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/audit-logs`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Create audit log entry
 * POST /api/audit-logs
 * Body: AuditLog details
 */
export const createAuditLog = async (logData: any) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.post('/audit-logs', logData);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// ==================== ANALYTICS APIs ====================

/**
 * Fetch vendor analytics/statistics
 * GET /api/vendors/:vendorId/analytics
 */
export const fetchVendorAnalytics = async (vendorId: string) => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get(`/vendors/${vendorId}/analytics`);
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

/**
 * Fetch dashboard statistics
 * GET /api/dashboard/stats
 */
export const fetchDashboardStats = async () => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get('/dashboard/stats');
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

export default apiClient;
