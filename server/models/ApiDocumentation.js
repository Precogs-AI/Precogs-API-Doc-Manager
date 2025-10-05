// ==================== models/ApiDocumentation.js ====================
import mongoose from 'mongoose';

const queryParamSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  required: { type: Boolean, default: false },
  description: { type: String, required: true },
  example: { type: String }
}, { _id: false });

const requestBodySchema = new mongoose.Schema({
  contentType: { type: String, default: 'application/json' },
  schema: { type: mongoose.Schema.Types.Mixed },
  example: { type: mongoose.Schema.Types.Mixed }
}, { _id: false });

const responseSchema = new mongoose.Schema({
  statusCode: { type: Number, required: true },
  description: { type: String, required: true },
  example: { type: mongoose.Schema.Types.Mixed }
}, { _id: false });

const apiDocumentationSchema = new mongoose.Schema({
  vertical: {
    type: String,
    required: true,
    enum: ['code', 'iac', 'container', 'dependency', 'integration', 'dashboard'],
    index: true
  },
  method: {
    type: String,
    required: true,
    enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
  },
  path: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  requiresAuth: {
    type: Boolean,
    default: false
  },
  requiresPaidSubscription: {
    type: Boolean,
    default: false
  },
  queryParams: [queryParamSchema],
  requestBody: requestBodySchema,
  responses: [responseSchema],
  tags: [String],
  deprecated: {
    type: Boolean,
    default: false
  },
  version: {
    type: String,
    default: 'v1'
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index for efficient querying
apiDocumentationSchema.index({ vertical: 1, order: 1 });
apiDocumentationSchema.index({ vertical: 1, method: 1 });

export default mongoose.model('ApiDocumentation', apiDocumentationSchema);