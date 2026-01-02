# 🚀 QUICK START GUIDE - Vendor Management System

## ⚡ Immediate Next Steps (5 Minutes)

### 1️⃣ Test the Frontend (With Mock Data)

```bash
# Navigate to frontend directory
cd /app/frontend

# Start development server (already configured)
yarn dev
```

**Expected Output:**
```
  VITE v6.4.1  ready in 1234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://0.0.0.0:3000/
```

**Open in browser:** http://localhost:3000

✅ You should see:
- Vendor Management Dashboard
- Sample vendors with mock data
- All features working (suspend, ban, activate)
- Responsive design

---

## 🔌 Connect to Your Backend (When Ready)

### Option A: Backend Already Exists

**Step 1:** Update environment variable
```bash
# Edit /app/frontend/.env
REACT_APP_BACKEND_URL=http://your-backend-url:8001/api
```

**Step 2:** Uncomment API integration

Edit `/app/frontend/src/App.tsx`:
```typescript
// Line 27 - UNCOMMENT:
import { useVendors } from './hooks/useVendors';

// Lines 38-50 - COMMENT OUT the mock data section

// Line 52 - UNCOMMENT:
const { vendors, loading, error, updateVendorData, suspendVendorList, banVendorList, activateVendorList } = useVendors();
```

**Step 3:** Enable API calls

Edit `/app/frontend/src/services/api.ts`:
```typescript
// For each function, uncomment the API call and remove the throw statement

// BEFORE:
export const fetchVendors = async (): Promise<Vendor[]> => {
  // UNCOMMENT WHEN BACKEND IS READY:
  // const response = await apiClient.get('/vendors');
  // return response.data;
  
  throw new Error('Backend not connected - using mock data');
};

// AFTER:
export const fetchVendors = async (): Promise<Vendor[]> => {
  const response = await apiClient.get('/vendors');
  return response.data;
};
```

**Step 4:** Restart frontend
```bash
yarn dev
```

---

### Option B: Need to Build Backend

Follow the complete guide: `/app/BACKEND_SETUP_GUIDE.md`

**Quick Backend Setup (15 minutes):**

```bash
# Create backend directory
mkdir -p /app/backend && cd /app/backend

# Initialize project
npm init -y

# Install dependencies
npm install express mysql2 sequelize dotenv cors helmet morgan

# Install dev dependencies
npm install --save-dev nodemon

# Create folder structure
mkdir -p config models controllers routes middleware utils
```

**Create `.env` file:**
```env
PORT=8001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vendor_management
DB_USER=root
DB_PASSWORD=your_password
FRONTEND_URL=http://localhost:3000
```

**Create `server.js`:** (See `/app/BACKEND_SETUP_GUIDE.md` for complete code)

**Start backend:**
```bash
npm run dev
```

**Test endpoint:**
```bash
curl http://localhost:8001/api/health
```

---

## 📋 API Endpoints Your Backend Should Implement

### Priority 1 (Core Features)
```
GET    /api/vendors              # List all vendors
GET    /api/vendors/:id          # Get single vendor
PUT    /api/vendors/:id          # Update vendor
POST   /api/vendors/suspend      # Suspend vendors
POST   /api/vendors/ban          # Ban vendors
POST   /api/vendors/activate     # Activate vendors
```

### Priority 2 (Additional Features)
```
GET    /api/vendors/:vendorId/treks
GET    /api/vendors/:vendorId/wallet
GET    /api/vendors/:vendorId/disputes
GET    /api/vendors/:vendorId/tickets
```

**See complete list in:** `/app/frontend/README.md` (Backend API Endpoints section)

---

## 🗄️ Database Quick Setup (MySQL)

```sql
-- Create database
CREATE DATABASE vendor_management;
USE vendor_management;

-- Create vendors table
CREATE TABLE vendors (
  id VARCHAR(36) PRIMARY KEY,
  company_name VARCHAR(255) NOT NULL,
  owner_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(20),
  location VARCHAR(255),
  status ENUM('Active', 'Suspended', 'Banned') DEFAULT 'Active',
  premium_tier ENUM('None', 'Gold', 'Platinum') DEFAULT 'None',
  credibility_score DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO vendors (id, company_name, owner_name, email, status) VALUES
('vendor-1', 'Mountain Adventures', 'John Doe', 'john@example.com', 'Active'),
('vendor-2', 'Peak Expeditions', 'Jane Smith', 'jane@example.com', 'Active');
```

---

## 🎨 Current Features (Working with Mock Data)

### ✅ Dashboard
- View all vendors
- Summary statistics
- Filter by status (Active, Suspended, Banned)
- Search functionality
- Premium tier filtering

### ✅ Vendor Profile
- Complete vendor information
- Trek management
- Wallet & transactions
- Disputes & support tickets
- Cancellations history
- Coupons management
- Notifications
- Audit trail
- Reviews summary

### ✅ Actions
- Suspend vendor (with reason)
- Ban vendor
- Activate vendor
- Update vendor details

### ✅ UI Features
- Responsive design
- Toast notifications
- Loading states
- Error handling
- Modal dialogs
- Status badges
- Interactive tables

---

## 📁 Key Files Reference

| File | Purpose | Action Required |
|------|---------|-----------------|
| `/app/frontend/src/App.tsx` | Main component | Uncomment API integration when backend ready |
| `/app/frontend/src/services/api.ts` | API calls | Uncomment endpoints when backend ready |
| `/app/frontend/src/hooks/useVendors.ts` | Data management | Uncomment API calls when backend ready |
| `/app/frontend/.env` | Configuration | Update backend URL |
| `/app/frontend/src/data/mockData.ts` | Mock data | Can be removed after backend connection |

---

## 🧪 Testing Checklist

### Frontend (Mock Data)
- [ ] Run `yarn dev`
- [ ] Visit http://localhost:3000
- [ ] View vendor dashboard
- [ ] Click on a vendor to view profile
- [ ] Try filtering vendors
- [ ] Test search functionality
- [ ] Try suspending a vendor
- [ ] Check toast notifications
- [ ] Test on mobile viewport

### Backend (When Ready)
- [ ] Backend server running on port 8001
- [ ] Test health endpoint: `curl http://localhost:8001/api/health`
- [ ] Test vendors endpoint: `curl http://localhost:8001/api/vendors`
- [ ] Verify CORS headers
- [ ] Check database connection
- [ ] Test each CRUD operation

### Integration
- [ ] Update `.env` with backend URL
- [ ] Uncomment API code
- [ ] Restart frontend
- [ ] Test vendor list loading
- [ ] Test vendor profile loading
- [ ] Test suspend/ban/activate actions
- [ ] Verify error handling
- [ ] Check loading states

---

## 🐛 Troubleshooting

### Frontend Won't Start
```bash
# Clear and reinstall
rm -rf node_modules yarn.lock
yarn install
yarn dev
```

### API Calls Failing
1. Check `.env` has correct `REACT_APP_BACKEND_URL`
2. Verify backend is running: `curl http://localhost:8001/api/health`
3. Check browser console for CORS errors
4. Ensure backend has CORS enabled

### Port Already in Use
```bash
# Change port in vite.config.ts
server: {
  port: 3001, // Changed from 3000
}
```

### Build Errors
```bash
# Clean build
rm -rf dist
yarn build
```

---

## 📚 Documentation Quick Links

1. **Frontend README:** `/app/frontend/README.md` (22KB)
   - Complete setup guide
   - API integration steps
   - Component documentation

2. **Backend Setup Guide:** `/app/BACKEND_SETUP_GUIDE.md` (15KB)
   - Node.js + Express setup
   - MySQL configuration
   - Complete code samples

3. **Project Summary:** `/app/PROJECT_SUMMARY.md`
   - What was done
   - Architecture overview
   - Statistics

4. **API Service:** `/app/frontend/src/services/api.ts`
   - All endpoint definitions
   - Request/response types
   - Error handling

5. **Type Definitions:** `/app/frontend/src/types/index.ts`
   - Complete TypeScript types
   - Data models
   - Enums

---

## 🎯 Success Criteria

### ✅ Frontend Working (With Mock Data)
- Dashboard displays
- Navigation works
- All features functional
- No console errors
- Responsive design working

### ✅ Backend Connected
- API calls successful
- Real data loading
- CRUD operations working
- Error handling functional
- Loading states showing

### ✅ Production Ready
- Build successful: `yarn build`
- No TypeScript errors
- No ESLint warnings
- Optimized bundle size
- Environment variables configured

---

## 🚀 Deployment (Future)

### Frontend Build
```bash
cd /app/frontend
yarn build
# Files in /dist ready for deployment
```

### Deployment Platforms
- **Vercel** - Recommended for Vite apps
- **Netlify** - Easy static hosting
- **AWS S3 + CloudFront** - Scalable
- **DigitalOcean** - VPS option

### Backend Deployment
- **Heroku** - Easy Node.js hosting
- **Railway** - Modern platform
- **AWS EC2** - Full control
- **DigitalOcean App Platform** - Managed hosting

---

## 💡 Pro Tips

1. **Start Simple:** Test with mock data first
2. **One Endpoint at a Time:** Connect endpoints incrementally
3. **Check Logs:** Always check browser console and backend logs
4. **Use Postman:** Test backend endpoints before frontend integration
5. **Version Control:** Commit after each working feature
6. **Environment Variables:** Never hardcode URLs or secrets
7. **Error Handling:** Always handle errors gracefully
8. **Loading States:** Show loading indicators for better UX

---

## 📞 Need Help?

### Resources
- Frontend README: Complete integration guide
- Backend Guide: Step-by-step setup
- Code Comments: Extensively documented
- Type Definitions: Self-documenting types

### Common Issues
1. **CORS errors:** Enable CORS in backend
2. **404 errors:** Check API endpoint URLs
3. **Build errors:** Check TypeScript compilation
4. **Connection refused:** Verify backend is running

---

## ✨ What's Next?

1. **Now:** Test frontend with mock data
2. **Next:** Build your backend
3. **Then:** Connect frontend to backend
4. **Finally:** Deploy to production

---

**🎉 Everything is ready! Start with `yarn dev` and see your app in action!**

**Questions? Check:** `/app/frontend/README.md` for detailed answers.

---

**Project Status:** ✅ COMPLETE & READY  
**Last Updated:** January 2, 2025  
**Frontend:** Fully functional with mock data  
**Backend:** Ready to connect when available
