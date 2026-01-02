# 🔧 Backend Setup Guide - Node.js + MySQL

This guide will help you create a Node.js + Express backend with MySQL database to connect with the Vendor Management frontend.

---

## 📦 Recommended Tech Stack

- **Node.js** (v18+)
- **Express.js** - Web framework
- **MySQL2** - MySQL client
- **Sequelize** or **Prisma** - ORM (recommended)
- **dotenv** - Environment variables
- **cors** - Cross-Origin Resource Sharing
- **helmet** - Security headers
- **morgan** - HTTP request logger
- **express-validator** - Input validation

---

## 🚀 Quick Start

### 1. Create Backend Directory Structure

```bash
mkdir -p /app/backend
cd /app/backend

# Initialize Node.js project
npm init -y

# Install dependencies
npm install express mysql2 sequelize dotenv cors helmet morgan express-validator
npm install --save-dev nodemon
```

### 2. Create Folder Structure

```
/app/backend/
├── config/
│   └── database.js          # Database configuration
├── models/                   # Sequelize models
│   ├── Vendor.js
│   ├── Trek.js
│   ├── Wallet.js
│   ├── Dispute.js
│   └── index.js
├── controllers/              # Route controllers
│   ├── vendorController.js
│   ├── trekController.js
│   ├── walletController.js
│   └── disputeController.js
├── routes/                   # API routes
│   ├── vendorRoutes.js
│   ├── trekRoutes.js
│   ├── walletRoutes.js
│   └── disputeRoutes.js
├── middleware/               # Custom middleware
│   ├── errorHandler.js
│   └── validator.js
├── utils/                    # Utility functions
│   └── helpers.js
├── .env                      # Environment variables
├── server.js                 # Main server file
└── package.json
```

---

## 🗄️ Database Setup

### 3. Create MySQL Database

```sql
CREATE DATABASE vendor_management;
USE vendor_management;
```

### 4. Configure Database Connection

Create `/app/backend/config/database.js`:

```javascript
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

module.exports = sequelize;
```

### 5. Create Environment Variables

Create `/app/backend/.env`:

```env
# Server Configuration
PORT=8001
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=vendor_management
DB_USER=root
DB_PASSWORD=your_password

# CORS Configuration
FRONTEND_URL=http://localhost:3000

# JWT Secret (if using authentication)
JWT_SECRET=your_super_secret_key_change_this
```

---

## 🏗️ Create Models

### 6. Vendor Model

Create `/app/backend/models/Vendor.js`:

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Vendor = sequelize.define('Vendor', {
  id: {
    type: DataTypes.STRING(36),
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  companyName: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  companyAddress: DataTypes.TEXT,
  ownerName: DataTypes.STRING(255),
  ownerAddress: DataTypes.TEXT,
  location: DataTypes.STRING(255),
  yoe: DataTypes.INTEGER,
  premiumTier: {
    type: DataTypes.ENUM('None', 'Gold', 'Platinum'),
    defaultValue: 'None'
  },
  credibilityScore: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 0
  },
  email: DataTypes.STRING(255),
  phone: DataTypes.STRING(20),
  status: {
    type: DataTypes.ENUM('Active', 'Suspended', 'Banned'),
    defaultValue: 'Active'
  },
  lastLogoutAddress: DataTypes.STRING(255),
  gstNumber: DataTypes.STRING(50),
  businessType: DataTypes.STRING(100),
  businessEntity: DataTypes.STRING(100),
  panNumber: DataTypes.STRING(20),
  adminNotes: DataTypes.TEXT
}, {
  tableName: 'vendors',
  timestamps: true,
  underscored: true
});

module.exports = Vendor;
```

### 7. Trek Model

Create `/app/backend/models/Trek.js`:

```javascript
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Trek = sequelize.define('Trek', {
  tbrId: {
    type: DataTypes.STRING(36),
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  vendorId: {
    type: DataTypes.STRING(36),
    allowNull: false
  },
  serviceName: DataTypes.STRING(255),
  sourceCity: DataTypes.STRING(100),
  destination: DataTypes.STRING(100),
  departure: DataTypes.DATE,
  arrival: DataTypes.DATE,
  approvedAt: DataTypes.DATE,
  bookedSlots: DataTypes.INTEGER,
  totalSlots: DataTypes.INTEGER,
  cancelledSlots: DataTypes.INTEGER,
  duration: DataTypes.STRING(50),
  status: {
    type: DataTypes.ENUM('Ongoing', 'Completed', 'Upcoming', 'Cancelled'),
    defaultValue: 'Upcoming'
  },
  price: DataTypes.DECIMAL(10, 2),
  revenueGenerated: DataTypes.DECIMAL(10, 2)
}, {
  tableName: 'treks',
  timestamps: true,
  underscored: true
});

module.exports = Trek;
```

---

## 🛤️ Create Routes & Controllers

### 8. Vendor Controller

Create `/app/backend/controllers/vendorController.js`:

```javascript
const Vendor = require('../models/Vendor');

// Get all vendors
exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.findAll();
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get vendor by ID
exports.getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update vendor
exports.updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }
    await vendor.update(req.body);
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Suspend vendors
exports.suspendVendors = async (req, res) => {
  try {
    const { vendorIds, reason, days } = req.body;
    await Vendor.update(
      { status: 'Suspended' },
      { where: { id: vendorIds } }
    );
    res.json({ message: 'Vendors suspended successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Ban vendors
exports.banVendors = async (req, res) => {
  try {
    const { vendorIds } = req.body;
    await Vendor.update(
      { status: 'Banned' },
      { where: { id: vendorIds } }
    );
    res.json({ message: 'Vendors banned successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Activate vendors
exports.activateVendors = async (req, res) => {
  try {
    const { vendorIds } = req.body;
    await Vendor.update(
      { status: 'Active' },
      { where: { id: vendorIds } }
    );
    res.json({ message: 'Vendors activated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

### 9. Vendor Routes

Create `/app/backend/routes/vendorRoutes.js`:

```javascript
const express = require('express');
const router = express.Router();
const vendorController = require('../controllers/vendorController');

// GET routes
router.get('/', vendorController.getAllVendors);
router.get('/:id', vendorController.getVendorById);

// PUT routes
router.put('/:id', vendorController.updateVendor);

// POST routes
router.post('/suspend', vendorController.suspendVendors);
router.post('/ban', vendorController.banVendors);
router.post('/activate', vendorController.activateVendors);

module.exports = router;
```

---

## 🚀 Main Server File

### 10. Create Server

Create `/app/backend/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const sequelize = require('./config/database');
const vendorRoutes = require('./routes/vendorRoutes');
// Import other routes here

const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/vendors', vendorRoutes);
// Add other routes here
// app.use('/api/treks', trekRoutes);
// app.use('/api/wallet', walletRoutes);
// app.use('/api/disputes', disputeRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Database sync and server start
sequelize.sync({ alter: true })
  .then(() => {
    console.log('✅ Database connected and synced');
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
    });
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err);
    process.exit(1);
  });
```

### 11. Update package.json Scripts

```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  }
}
```

---

## 🧪 Testing the Backend

### 12. Start the Server

```bash
cd /app/backend
npm run dev
```

### 13. Test API Endpoints

```bash
# Health check
curl http://localhost:8001/api/health

# Get all vendors
curl http://localhost:8001/api/vendors

# Get vendor by ID
curl http://localhost:8001/api/vendors/vendor-id-here

# Update vendor
curl -X PUT http://localhost:8001/api/vendors/vendor-id-here \
  -H "Content-Type: application/json" \
  -d '{"companyName": "Updated Company Name"}'
```

---

## 🔗 Connecting Frontend to Backend

### 14. Frontend Configuration

1. Update `/app/frontend/.env`:
   ```env
   REACT_APP_BACKEND_URL=http://localhost:8001/api
   ```

2. Uncomment API calls in `/app/frontend/src/services/api.ts`

3. Uncomment hook in `/app/frontend/src/App.tsx`

4. Restart frontend:
   ```bash
   cd /app/frontend
   yarn dev
   ```

---

## 🔒 Additional Features to Implement

### Authentication (Optional)
- JWT-based authentication
- Role-based access control (Admin, Vendor)
- Password hashing with bcrypt

### Validation
- Input validation using express-validator
- Schema validation
- Sanitization

### Advanced Features
- Pagination for list endpoints
- Filtering and sorting
- File uploads (documents, images)
- Email notifications
- Logging system
- Rate limiting
- API documentation (Swagger)

---

## 📊 Sample Data Seeder

Create `/app/backend/seeders/vendorSeeder.js`:

```javascript
const Vendor = require('../models/Vendor');

const sampleVendors = [
  {
    id: 'vendor-1',
    companyName: 'Mountain Adventures Co.',
    ownerName: 'John Doe',
    email: 'john@mountainadventures.com',
    phone: '+1234567890',
    location: 'Denver, CO',
    yoe: 5,
    status: 'Active',
    premiumTier: 'Gold',
    credibilityScore: 85.5
  },
  // Add more sample vendors...
];

async function seedVendors() {
  try {
    await Vendor.bulkCreate(sampleVendors);
    console.log('✅ Vendors seeded successfully');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

module.exports = seedVendors;
```

Run seeder:
```bash
node seeders/vendorSeeder.js
```

---

## 🐛 Troubleshooting

### MySQL Connection Issues
```bash
# Check MySQL is running
sudo systemctl status mysql

# Check credentials
mysql -u root -p

# Grant privileges
GRANT ALL PRIVILEGES ON vendor_management.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
```

### CORS Errors
- Ensure `cors` middleware is configured correctly
- Check `FRONTEND_URL` in `.env`
- Verify frontend is making requests to correct URL

### Port Already in Use
```bash
# Find process using port 8001
lsof -i :8001

# Kill process
kill -9 <PID>
```

---

## 📚 Recommended Resources

- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [MySQL2 Package](https://www.npmjs.com/package/mysql2)
- [REST API Best Practices](https://restfulapi.net/)

---

## ✅ Implementation Checklist

- [ ] Install Node.js and npm
- [ ] Create backend folder structure
- [ ] Install dependencies
- [ ] Configure MySQL database
- [ ] Create Sequelize models
- [ ] Implement controllers
- [ ] Set up routes
- [ ] Create main server file
- [ ] Test endpoints with curl/Postman
- [ ] Connect frontend
- [ ] Add error handling
- [ ] Implement validation
- [ ] Add authentication (optional)
- [ ] Deploy to production

---

**🎉 Your backend is now ready to connect with the frontend!**
