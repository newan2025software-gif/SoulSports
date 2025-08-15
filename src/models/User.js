const { Schema, model, models } = require('mongoose');

const UserSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, index: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
  roleId: { type: Schema.Types.ObjectId, ref: 'Role', required: true },
  stores: [{ type: Schema.Types.ObjectId, ref: 'Store' }],
  isActive: { type: Boolean, default: true },
  lastLoginAt: { type: Date },
}, {
  timestamps: true,
});

// Indexes
UserSchema.index({ email: 1 });
UserSchema.index({ tenantId: 1, email: 1 });

module.exports = models.User || model('User', UserSchema);
