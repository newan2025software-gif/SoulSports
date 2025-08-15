const { z } = require('zod');

// User & Auth schemas
const UserSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  email: z.string().email(),
  name: z.string().min(1),
  passwordHash: z.string().optional(),
  roleId: z.string(),
  stores: z.array(z.string()),
  isActive: z.boolean().default(true),
  lastLoginAt: z.date().optional(),
});

const RoleSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  permissions: z.array(z.string()),
});

// Store & Terminal schemas
const StoreSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  code: z.string().min(1),
  address: z.string().optional(),
  timezone: z.string().default('Asia/Colombo'),
  receiptTemplateId: z.string().optional(),
  settings: z.record(z.any()).optional(),
});

const TerminalSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  storeId: z.string(),
  name: z.string().min(1),
  deviceId: z.string(),
  lastSeenAt: z.date().optional(),
});

// Product & Inventory schemas
const CategorySchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  parentId: z.string().optional(),
});

const VariantSchema = z.object({
  _id: z.string().optional(),
  name: z.string().min(1),
  sku: z.string().min(1),
  barcode: z.string().optional(),
  attributes: z.record(z.string()).optional(),
  price: z.number().min(0).optional(),
  cost: z.number().min(0).optional(),
  trackStock: z.boolean().optional(),
  images: z.array(z.string()).optional(),
});

const ProductSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  sku: z.string().min(1),
  barcode: z.string().optional(),
  categoryId: z.string().optional(),
  brand: z.string().optional(),
  hasVariants: z.boolean().default(false),
  attributes: z.record(z.string()).optional(),
  variants: z.array(VariantSchema).optional(),
  taxClassId: z.string().optional(),
  price: z.number().min(0),
  cost: z.number().min(0),
  trackStock: z.boolean().default(true),
  unit: z.string().default('pcs'),
  images: z.array(z.string()).optional(),
  status: z.enum(['active', 'inactive']).default('active'),
});

const StockSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  storeId: z.string(),
  productId: z.string(),
  variantId: z.string().optional(),
  qtyOnHand: z.number().min(0),
  qtyReserved: z.number().min(0).default(0),
  reorderPoint: z.number().min(0).optional(),
  reorderQty: z.number().min(0).optional(),
});

// Tax & Pricing schemas
const TaxClassSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  rate: z.number().min(0).max(1),
  inclusive: z.boolean().default(false),
});

const DiscountSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  name: z.string().min(1),
  type: z.enum(['percent', 'amount', 'bxgy']),
  value: z.number().min(0),
  constraints: z.record(z.any()).optional(),
  startsAt: z.date().optional(),
  endsAt: z.date().optional(),
  isActive: z.boolean().default(true),
});

// Customer schemas
const CustomerSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  code: z.string().optional(),
  name: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  group: z.string().optional(),
  addresses: z.array(z.record(z.string())).optional(),
  balance: z.number().default(0),
  points: z.number().default(0),
});

// Sale schemas
const SaleItemSchema = z.object({
  productId: z.string(),
  variantId: z.string().optional(),
  name: z.string(),
  sku: z.string(),
  barcode: z.string().optional(),
  qty: z.number().min(0.0001),
  price: z.number().min(0),
  discount: z.number().min(0).default(0),
  taxRate: z.number().min(0).max(1),
  taxInclusive: z.boolean(),
  lineTotal: z.number(),
});

const PaymentSchema = z.object({
  method: z.enum(['cash', 'card', 'mobile', 'giftcard', 'storecredit']),
  amount: z.number().min(0),
  reference: z.string().optional(),
  change: z.number().min(0).optional(),
});

const SaleSchema = z.object({
  _id: z.string().optional(),
  tenantId: z.string().optional(),
  storeId: z.string(),
  terminalId: z.string(),
  userId: z.string(),
  customerId: z.string().optional(),
  status: z.enum(['open', 'completed', 'void', 'refunded']),
  items: z.array(SaleItemSchema),
  totals: z.object({
    subTotal: z.number(),
    discountTotal: z.number(),
    taxTotal: z.number(),
    grandTotal: z.number(),
    rounding: z.number().optional(),
  }),
  payments: z.array(PaymentSchema),
  seq: z.number(),
  receiptNo: z.string(),
  parked: z.boolean().optional(),
  notes: z.string().optional(),
  source: z.enum(['pos', 'web']).default('pos'),
  offlineId: z.string().optional(),
});

// API Request/Response schemas
const CreateSaleRequest = z.object({
  storeId: z.string(),
  terminalId: z.string(),
  customerId: z.string().optional(),
  items: z.array(SaleItemSchema),
  payments: z.array(PaymentSchema),
  notes: z.string().optional(),
  offlineId: z.string().optional(),
});

const LoginRequest = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const CreateProductRequest = ProductSchema.omit({ _id: true });
const UpdateProductRequest = ProductSchema.partial().omit({ _id: true });

const CreateCustomerRequest = CustomerSchema.omit({ _id: true });
const UpdateCustomerRequest = CustomerSchema.partial().omit({ _id: true });

module.exports = {
  UserSchema,
  RoleSchema,
  StoreSchema,
  TerminalSchema,
  CategorySchema,
  VariantSchema,
  ProductSchema,
  StockSchema,
  TaxClassSchema,
  DiscountSchema,
  CustomerSchema,
  SaleItemSchema,
  PaymentSchema,
  SaleSchema,
  CreateSaleRequest,
  LoginRequest,
  CreateProductRequest,
  UpdateProductRequest,
  CreateCustomerRequest,
  UpdateCustomerRequest,
};
