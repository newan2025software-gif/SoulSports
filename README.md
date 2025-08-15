# SoulSport POS System

A comprehensive Point of Sale (POS) system built with Next.js 14, MongoDB, and JavaScript. Designed for retail sports stores with features like inventory management, sales processing, customer management, and offline capabilities.

## 🚀 Features

### Core POS Features
- **Fast Checkout**: Barcode scanning, product search, cart management
- **Payment Processing**: Cash, card, mobile payments with split payment support
- **Receipt Management**: Print, email, SMS receipts with customizable templates
- **Offline Mode**: Continue sales when internet is down, auto-sync when back online
- **Tax Management**: Configurable tax rates, inclusive/exclusive pricing
- **Discounts & Promotions**: Item-level and cart-level discounts, coupon codes

### Inventory Management
- **Product Catalog**: Products with variants, SKUs, barcodes, categories
- **Stock Tracking**: Real-time inventory levels, stock adjustments, transfers
- **Purchase Orders**: Supplier management, PO creation, goods receipt
- **Stock Analysis**: Low stock alerts, aging reports, ABC analysis

### Customer Management
- **Customer Database**: Contact info, purchase history, customer groups
- **Loyalty Program**: Points accrual/redemption, tier-based benefits
- **Gift Cards**: Issue, redeem, balance tracking

### Reporting & Analytics
- **Sales Reports**: Daily/weekly/monthly sales, payment breakdowns
- **Inventory Reports**: Stock valuation, movement, shrinkage analysis
- **Staff Reports**: Cashier performance, shift summaries
- **Tax Reports**: VAT/GST summaries for compliance

### Administration
- **User Management**: Role-based access control (RBAC)
- **Multi-store Support**: Manage multiple locations (optional)
- **Settings**: Tax rates, receipt templates, payment methods
- **Audit Logs**: Complete activity tracking

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), JavaScript/JSX, TailwindCSS, shadcn/ui
- **Backend**: Next.js API Routes, MongoDB with Mongoose
- **Authentication**: NextAuth.js with credentials provider
- **Validation**: Zod schemas for API validation
- **Styling**: TailwindCSS with custom POS-optimized components
- **Icons**: Lucide React
- **Database**: MongoDB with optimized indexes for POS operations

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v18 or higher)
- **MongoDB** (local installation or MongoDB Atlas)
- **Redis** (optional, for caching and background jobs)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd soulsport-pos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   The `.env` file is already included with default values. Update it with your configuration:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/soulsport-pos
   MONGODB_DB=soulsport-pos

   # NextAuth
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production

   # Regional Settings
   CURRENCY_CODE=LKR
   DEFAULT_TAX_RATE=0.15
   REGIONAL_TAX_NAME=VAT

   # Features
   ENABLE_MULTI_TENANT=false
   ```

4. **Set up the database**
   ```bash
   # Seed the database with sample data
   npm run seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   - Main page: http://localhost:3000
   - POS System: http://localhost:3000/pos
   - Inventory: http://localhost:3000/inventory

## 🔐 Default Login Credentials

After running the seed script, you can log in with:

- **Admin User**: `admin@soulsport.com` / `admin123`
- **Cashier User**: `cashier@soulsport.com` / `admin123`

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Populate database with sample data
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

## 📁 Project Structure

```
soulsport-pos/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── api/                      # API Routes
│   │   │   ├── products/
│   │   │   │   └── route.js          # Products API endpoints
│   │   │   └── sales/
│   │   │       └── route.js          # Sales API endpoints
│   │   ├── inventory/
│   │   │   └── page.jsx              # Inventory management page
│   │   ├── pos/
│   │   │   └── page.jsx              # Main POS interface
│   │   ├── globals.css               # Global styles
│   │   ├── layout.jsx                # Root layout component
│   │   └── page.jsx                  # Landing page
│   ├── lib/                          # Utility libraries
│   │   ├── db.js                     # MongoDB connection
│   │   └── schemas.js                # Zod validation schemas
│   └── models/                       # Mongoose models
│       ├── Product.js                # Product model
│       ├── Sale.js                   # Sale model
│       └── User.js                   # User model
├── scripts/
│   └── seed.js                       # Database seeding script
├── public/                           # Static assets
├── .env                              # Environment variables
├── .env.example                      # Environment variables template
├── next.config.js                    # Next.js configuration
├── package.json                      # Dependencies and scripts
├── tailwind.config.js                # Tailwind CSS configuration
└── README.md                         # Project documentation
```

## 🎯 Key Features Guide

### POS Interface (`/pos`)

The main POS interface is optimized for touch devices and keyboard shortcuts:

- **Product Search**: Type to search or scan barcodes
- **Cart Management**: Add/remove items, adjust quantities
- **Customer Selection**: Attach customers for loyalty points
- **Payment Processing**: Multiple payment methods, split payments
- **Keyboard Shortcuts**:
  - `F1` - Open payment dialog
  - `F2` - Apply discount
  - `F4` - Hold current sale
  - `F8` - Print receipt
  - `Esc` - Clear current line/cart

### Offline Mode

The POS system works offline:
- Sales are stored locally in browser storage
- Automatic sync when connection is restored
- Visual indicator shows offline status
- Queued sales counter in the interface

### API Endpoints

Key API endpoints include:

- `POST /api/sales` - Create new sale
- `GET /api/sales` - Retrieve sales with filtering
- `GET /api/products` - Search products
- `POST /api/products` - Create new product

### Database Schema

The system uses MongoDB with the following key collections:

- **Users**: Staff accounts with role-based permissions
- **Products**: Product catalog with variants and pricing
- **Sales**: Transaction records with line items and payments

## 🎨 Customization

### Regional Settings

The system supports different regions through environment variables:

- `CURRENCY_CODE`: Display currency (LKR, USD, EUR, etc.)
- `DEFAULT_TAX_RATE`: Default tax rate (0.15 = 15%)
- `REGIONAL_TAX_NAME`: Tax label (VAT, GST, Sales Tax)

### Multi-tenant Support

Enable multi-tenant mode by setting `ENABLE_MULTI_TENANT=true`. This adds tenant isolation to all data operations.

## 🖨️ Hardware Integration

### Receipt Printers

The system supports ESC/POS compatible receipt printers through a local bridge application:

1. Install the printer bridge (separate Electron app)
2. Configure printer IP/port in settings
3. Test printing from the POS interface

### Barcode Scanners

Supports keyboard wedge barcode scanners that input directly into the search field.

### Cash Drawers

Cash drawers connected to receipt printers can be opened automatically after successful transactions.

## 🚀 Production Deployment

### Environment Setup

1. Set up MongoDB (Atlas recommended for production)
2. Configure Redis for caching (optional but recommended)
3. Set secure `NEXTAUTH_SECRET`
4. Configure SMTP for receipt emails
5. Set up SSL certificates

### Build and Deploy

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Recommended Hosting

- **Vercel**: Easy deployment with built-in optimizations
- **Railway**: Full-stack hosting with database
- **DigitalOcean**: VPS with Docker deployment
- **AWS/GCP**: Enterprise-grade infrastructure

## 🔒 Security Considerations

- All API routes include input validation
- Passwords are hashed with bcrypt
- Role-based access control (RBAC)
- Audit logging for all operations
- Rate limiting on authentication endpoints
- HTTPS required in production

## ⚡ Performance Optimization

- Database indexes on frequently queried fields
- Optimistic UI updates for cart operations
- Image optimization for product photos
- Lazy loading for large product catalogs
- Caching for frequently accessed data

## 📦 Sample Data Included

- **12+ sports products** (Nike, Adidas, Under Armour, Puma, etc.)
- **2 user accounts** with different roles
- **Realistic pricing** in Sri Lankan Rupees
- **Product categories** and brands
- **Barcode data** for scanning simulation

## 🛠️ Development

### File Structure Explanation

- **`src/app/`**: Next.js 14 App Router pages and API routes
- **`src/lib/`**: Shared utilities, database connection, and schemas
- **`src/models/`**: Mongoose database models
- **`scripts/`**: Database seeding and migration scripts
- **`public/`**: Static assets (images, icons, etc.)

### Adding New Features

1. **Database Models**: Add new Mongoose models in `src/models/`
2. **API Routes**: Create new API endpoints in `src/app/api/`
3. **Pages**: Add new pages in `src/app/`
4. **Validation**: Define Zod schemas in `src/lib/schemas.js`

## 🤝 Support and Contributing

For support or to contribute to this project:

1. Check existing issues in the repository
2. Create detailed bug reports with reproduction steps
3. Follow the coding standards and include tests
4. Submit pull requests with clear descriptions

## 📄 License

This project is licensed under the MIT License. See the LICENSE file for details.

---

**SoulSport POS** - Built for modern retail operations with reliability, speed, and scalability in mind.
