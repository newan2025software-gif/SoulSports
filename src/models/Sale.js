const { Schema, model, models } = require('mongoose');

const SaleItemSchema = new Schema({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  variantId: { type: Schema.Types.ObjectId, ref: 'Product.variants' },
  name: { type: String, required: true },
  sku: { type: String, required: true },
  barcode: String,
  qty: { type: Number, required: true, min: 0.0001 },
  price: { type: Number, required: true, min: 0 },
  discount: { type: Number, default: 0, min: 0 },
  taxRate: { type: Number, required: true, min: 0, max: 1 },
  taxInclusive: { type: Boolean, required: true },
  lineTotal: { type: Number, required: true },
}, { _id: false });

const PaymentSchema = new Schema({
  method: { 
    type: String, 
    enum: ['cash', 'card', 'mobile', 'giftcard', 'storecredit'],
    required: true 
  },
  amount: { type: Number, required: true, min: 0 },
  reference: String,
  change: { type: Number, min: 0 },
}, { _id: false });

const SaleSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, index: true },
  storeId: { type: Schema.Types.ObjectId, ref: 'Store', required: true, index: true },
  terminalId: { type: Schema.Types.ObjectId, ref: 'Terminal', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  customerId: { type: Schema.Types.ObjectId, ref: 'Customer' },
  status: { 
    type: String, 
    enum: ['open', 'completed', 'void', 'refunded'],
    default: 'open',
    index: true 
  },
  items: [SaleItemSchema],
  totals: {
    subTotal: { type: Number, required: true },
    discountTotal: { type: Number, required: true },
    taxTotal: { type: Number, required: true },
    grandTotal: { type: Number, required: true },
    rounding: Number,
  },
  payments: [PaymentSchema],
  seq: { type: Number, required: true },
  receiptNo: { type: String, required: true, index: true },
  parked: { type: Boolean, default: false },
  notes: String,
  source: { type: String, enum: ['pos', 'web'], default: 'pos' },
  offlineId: { type: String, index: true }, // For offline sync
}, {
  timestamps: true,
});

// Indexes
SaleSchema.index({ storeId: 1, createdAt: -1 });
SaleSchema.index({ receiptNo: 1 });
SaleSchema.index({ tenantId: 1, storeId: 1, createdAt: -1 });
SaleSchema.index({ offlineId: 1 });

module.exports = models.Sale || model('Sale', SaleSchema);
