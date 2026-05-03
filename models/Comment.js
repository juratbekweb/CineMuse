import mongoose from 'mongoose';

const CommentSchema = new mongoose.Schema(
  {
    postSlug: { type: String, required: true, index: true },
    name: { type: String, required: true, maxlength: 80 },
    body: { type: String, required: true, maxlength: 2000 },
    approved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Comment || mongoose.model('Comment', CommentSchema);
