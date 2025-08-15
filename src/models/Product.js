const { Schema, model, models } = require('mongoose');

const VariantSchema = new Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true },
  barcode: String,
  attributes: { type: Map, of: String },
  price: { type: Number, min: 0 },
  cost: { type: Number, min: 0 },
  trackStock: { type: Boolean, default: true },
  images: [String],
});

const ProductSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, index: true },
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  barcode: { type: String, index: true },
  categoryId: { type: Schema.Types.ObjectId, ref: 'Category' },
  brand: String,
  hasVariants: { type: Boolean, default: false },
  attributes: { type: Map, of: String },
  variants: [VariantSchema],
  taxClassId: { type: Schema.Types.ObjectId, ref: 'TaxClass' },
  price: { type: Number, required: true, min: 0 },
  cost: { type: Number, required: true, min: 0 },
  trackStock: { type: Boolean, default: true },
  unit: { type: String, default: 'pcs' },
  images: [String],
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
}, {
  timestamps: true,
});

// Indexes
ProductSchema.index({ sku: 1 });
ProductSchema.index({ barcode: 1 });
ProductSchema.index({ tenantId: 1, status: 1 });
ProductSchema.index({ name: 'text', sku: 'text' });

module.exports = models.Product || model('Product', ProductSchema);
