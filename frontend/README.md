# 🏢 Vendor Management System - Frontend

A comprehensive vendor management dashboard built with **React 19**, **TypeScript**, and **Vite**. This frontend is architecturally structured and ready to connect to a **Node.js + MySQL** backend.

---

## 📁 Project Structure

```
/app/frontend/
├── public/                          # Static assets
│   └── vite.svg                    # App icon
├── src/
│   ├── components/                  # React components
│   │   ├── ui/                     # Reusable UI components
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Toast.tsx
│   │   ├── sections/               # Feature-specific sections
│   │   │   ├── ProfileSection.tsx
│   │   │   ├── WalletSection.tsx
│   │   │   ├── TrekManagementSection.tsx
│   │   │   ├── DisputesSection.tsx
│   │   │   ├── SupportTicketSection.tsx
│   │   │   ├── CancellationsSection.tsx
│   │   │   ├── CouponsSection.tsx
│   │   │   ├── NotificationSection.tsx
│   │   │   ├── AuditTrailSection.tsx
│   │   │   ├── ReviewsSection.tsx
│   │   │   └── TrekRoutesSection.tsx
│   │   ├── VendorsDashboard.tsx    # Main dashboard
│   │   ├── VendorProfile.tsx       # Vendor detail view
│   │   ├── VendorTable.tsx         # Vendor listing table
│   │   ├── Header.tsx              # App header
│   │   ├── SourceCityAnalytics.tsx # Analytics component
│   │   └── icons.tsx               # Icon components
│   ├── services/                    # API integration layer
│   │   └── api.ts                  # Backend API calls (commented)
│   ├── hooks/                       # Custom React hooks
│   │   └── useVendors.ts           # Vendor data management hook
│   ├── types/                       # TypeScript type definitions
│   │   └── index.ts                # All app types
│   ├── utils/                       # Utility functions
│   │   └── helpers.ts              # Helper functions
│   ├── data/                        # Mock data (temporary)
│   │   ├── mockData.ts             # Sample vendor data
│   │   └── cancellationData.ts     # Cancellation samples
│   ├── App.tsx                      # Root component
│   ├── App.css                      # App-specific styles
│   ├── index.tsx                    # App entry point
│   └── index.css                    # Global styles
├── .env                             # Environment variables
├── index.html                       # HTML template
├── package.json                     # Dependencies
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript config
├── tsconfig.node.json               # TS config for Node
├── tailwind.config.js               # Tailwind CSS config
└── postcss.config.js                # PostCSS config
```

---

## ✨ Features

### 🎯 Core Functionality
- **Vendor Dashboard** - Overview of all vendors with statistics
- **Vendor Profiles** - Detailed vendor information
- **Status Management** - Suspend, ban, or activate vendors
- **Trek Management** - View and manage vendor treks
- **Financial Tracking** - Wallet, transactions, withdrawals
- **Dispute Resolution** - Handle disputes and support tickets
- **Notifications** - Track all vendor communications
- **Audit Logs** - Complete activity history
- **Analytics** - Performance metrics and insights

### 🎨 UI Features
- Responsive design (mobile, tablet, desktop)
- Real-time toast notifications
- Advanced filtering and search
- Sortable data tables
- Interactive cards and modals
- Status badges and indicators

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Yarn package manager

### Installation

1. **Navigate to frontend directory:**
   ```bash
   cd /app/frontend
   ```

2. **Install dependencies:**
   ```bash
   yarn install
   ```

3. **Configure environment variables:**
   ```bash
   # Edit .env file
   REACT_APP_BACKEND_URL=http://localhost:8001/api
   ```

4. **Run development server:**
   ```bash
   yarn dev
   ```

5. **Access the app:**
   ```
   http://localhost:3000
   ```

---

## 🔌 Backend Integration Guide

The app is currently using **mock data** but is fully prepared for backend connection.

### Step 1: Update Environment Variable

Edit `/app/frontend/.env`:
```env
REACT_APP_BACKEND_URL=http://your-backend-url:8001/api
```

### Step 2: Uncomment API Integration Code

#### In `/app/frontend/src/App.tsx`:

**Line 27** - Uncomment the import:
```typescript
import { useVendors } from './hooks/useVendors';
```

**Lines 38-50** - Comment out the mock data section:
```typescript
// COMMENT THIS OUT:
// const [vendors, setVendors] = useState<Vendor[]>(() => 
//   initialVendors.map(v => ({
//     ...v,
//     credibilityScore: calculateCredibilityScore(v)
//   }))
// );
```

**Line 52** - Uncomment the hook:
```typescript
const { vendors, loading, error, updateVendorData, suspendVendorList, banVendorList, activateVendorList } = useVendors();
```

**Lines 80-170** - Replace mock implementations with hook functions:
```typescript
// BEFORE (Mock):
const handleSuspendVendors = async (vendorIds: string[], reason: string, days: number) => {
  const newVendors = vendors.map(v =>
    vendorIds.includes(v.id) ? { ...v, status: VendorStatus.Suspended } : v
  );
  setVendors(newVendors);
  // ...
};

// AFTER (API Connected):
const handleSuspendVendors = async (vendorIds: string[], reason: string, days: number) => {
  try {
    await suspendVendorList(vendorIds, reason, days);
    showToast(`Successfully suspended ${vendorIds.length} vendor(s).`, 'success');
  } catch (err: any) {
    showToast(err.message || 'Failed to suspend vendors', 'error');
  }
};
```

### Step 3: Enable API Calls in Services

Edit `/app/frontend/src/services/api.ts`:

Uncomment the API call lines and remove the `throw` statements. For example:

**Before:**
```typescript
export const fetchVendors = async (): Promise<Vendor[]> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get('/vendors');
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};
```

**After:**
```typescript
export const fetchVendors = async (): Promise<Vendor[]> => {
  const response = await apiClient.get('/vendors');
  return response.data;
};
```

### Step 4: Enable API Calls in Custom Hook

Edit `/app/frontend/src/hooks/useVendors.ts`:

Uncomment the import and API calls (lines 11-16 and throughout the file).

---

## 📡 Backend API Endpoints Required

Your Node.js + MySQL backend should implement these endpoints:

### Vendor Management
- `GET /api/vendors` - Fetch all vendors
- `GET /api/vendors/:id` - Fetch single vendor
- `PUT /api/vendors/:id` - Update vendor
- `POST /api/vendors/suspend` - Suspend vendors
- `POST /api/vendors/ban` - Ban vendors
- `POST /api/vendors/activate` - Activate vendors
- `PATCH /api/vendors/:id/status` - Update vendor status

### Trek Management
- `GET /api/vendors/:vendorId/treks` - Get vendor treks
- `GET /api/treks/:trekId` - Get trek details

### Wallet & Transactions
- `GET /api/vendors/:vendorId/wallet` - Get wallet details
- `POST /api/wallet/withdraw` - Process withdrawal
- `PATCH /api/wallet/withdrawals/:withdrawalId` - Update withdrawal status

### Disputes & Support
- `GET /api/vendors/:vendorId/disputes` - Get disputes
- `PATCH /api/disputes/:disputeId` - Update dispute
- `GET /api/vendors/:vendorId/tickets` - Get support tickets
- `PATCH /api/tickets/:ticketId` - Update ticket

### Additional Endpoints
- `GET /api/vendors/:vendorId/coupons` - Get coupons
- `POST /api/coupons` - Create coupon
- `GET /api/vendors/:vendorId/notifications` - Get notifications
- `POST /api/notifications` - Send notification
- `GET /api/vendors/:vendorId/audit-logs` - Get audit logs
- `POST /api/audit-logs` - Create audit log
- `GET /api/vendors/:vendorId/analytics` - Get analytics
- `GET /api/dashboard/stats` - Get dashboard stats

---

## 🗄️ Database Schema Suggestion

### MySQL Tables

#### vendors
```sql
CREATE TABLE vendors (
  id VARCHAR(36) PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  company_address TEXT,
  owner_name VARCHAR(255),
  owner_address TEXT,
  location VARCHAR(255),
  yoe INT,
  premium_tier ENUM('None', 'Gold', 'Platinum'),
  credibility_score DECIMAL(5,2),
  email VARCHAR(255),
  phone VARCHAR(20),
  status ENUM('Active', 'Suspended', 'Banned'),
  last_logout_address VARCHAR(255),
  gst_number VARCHAR(50),
  business_type VARCHAR(100),
  business_entity VARCHAR(100),
  pan_number VARCHAR(20),
  admin_notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### treks
```sql
CREATE TABLE treks (
  tbr_id VARCHAR(36) PRIMARY KEY,
  vendor_id VARCHAR(36),
  service_name VARCHAR(255),
  source_city VARCHAR(100),
  destination VARCHAR(100),
  departure DATETIME,
  arrival DATETIME,
  approved_at DATETIME,
  booked_slots INT,
  total_slots INT,
  cancelled_slots INT,
  duration VARCHAR(50),
  status ENUM('Ongoing', 'Completed', 'Upcoming', 'Cancelled'),
  price DECIMAL(10,2),
  revenue_generated DECIMAL(10,2),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);
```

#### wallets
```sql
CREATE TABLE wallets (
  id VARCHAR(36) PRIMARY KEY,
  vendor_id VARCHAR(36),
  status ENUM('Active', 'Freeze', 'Ban', 'Flagged'),
  total_earnings DECIMAL(12,2),
  total_withdrawn DECIMAL(12,2),
  available_balance DECIMAL(12,2),
  locked_balance DECIMAL(12,2),
  pending_refund_balance DECIMAL(12,2),
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);
```

#### disputes
```sql
CREATE TABLE disputes (
  id VARCHAR(36) PRIMARY KEY,
  vendor_id VARCHAR(36),
  support_ticket_id VARCHAR(36),
  booking_id VARCHAR(36),
  tbr_id VARCHAR(36),
  user_id VARCHAR(36),
  user_name VARCHAR(255),
  agent_id VARCHAR(36),
  agent_name VARCHAR(255),
  category VARCHAR(100),
  status ENUM('Resolved', 'In Progress', 'Escalated', 'Pending'),
  keyword VARCHAR(100),
  resolution TEXT,
  created_at TIMESTAMP,
  resolved_date TIMESTAMP,
  FOREIGN KEY (vendor_id) REFERENCES vendors(id)
);
```

*(Additional tables: withdrawals, transactions, support_tickets, coupons, notifications, audit_logs, etc.)*

---

## 🛠️ Technology Stack

- **React 19.2.0** - UI framework
- **TypeScript 5.8.2** - Type safety
- **Vite 6.2.0** - Build tool
- **Tailwind CSS 3.4.17** - Styling
- **Axios 1.8.4** - HTTP client
- **ESLint** - Code linting

---

## 📦 Build for Production

```bash
# Build the app
yarn build

# Preview production build
yarn preview
```

Built files will be in `/app/frontend/dist/`

---

## 🔧 Available Scripts

- `yarn dev` - Start development server (port 3000)
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

---

## 🎨 Customization

### Update Backend URL
Edit `.env` file and restart the server.

### Modify Styling
- Global styles: `/src/index.css`
- Component styles: `/src/App.css`
- Tailwind config: `tailwind.config.js`

### Add New Components
Place components in appropriate folders:
- UI components → `/src/components/ui/`
- Feature sections → `/src/components/sections/`
- Pages → `/src/components/`

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
```bash
rm -rf node_modules yarn.lock
yarn install
```

### Issue: "Port 3000 is already in use"
Edit `vite.config.ts` and change the port:
```typescript
server: {
  port: 3001, // Change this
}
```

### Issue: API calls failing
1. Check `.env` file for correct backend URL
2. Ensure backend server is running
3. Check browser console for CORS errors
4. Verify API endpoints match backend routes

---

## 📝 Notes

- **Mock Data Location:** `/src/data/mockData.ts`
- **API Service:** `/src/services/api.ts` (all endpoints defined)
- **Custom Hook:** `/src/hooks/useVendors.ts` (data management)
- **Type Definitions:** `/src/types/index.ts` (complete type system)

---

## 🤝 Backend Integration Checklist

- [ ] Backend server running on port 8001
- [ ] All API endpoints implemented
- [ ] CORS enabled for frontend origin
- [ ] Database tables created
- [ ] Update `REACT_APP_BACKEND_URL` in `.env`
- [ ] Uncomment API integration code in `App.tsx`
- [ ] Uncomment API calls in `services/api.ts`
- [ ] Uncomment API calls in `hooks/useVendors.ts`
- [ ] Test all features with real backend
- [ ] Remove mock data files (optional)

---

## 📄 License

This project is part of the Vendor Management System.

---

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API endpoint documentation
3. Inspect browser console for errors
4. Verify backend server logs

---

**Made with ❤️ using React, TypeScript, and Vite**
