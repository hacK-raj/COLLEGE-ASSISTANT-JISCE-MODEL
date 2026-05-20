import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    filename: { type: String, required: true },
    path: { type: String, required: true },
    mimeType: { type: String },
    chunks: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Document', documentSchema);
