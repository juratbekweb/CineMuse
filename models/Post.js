import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, index: true, lowercase: true },
    excerpt: { type: String, default: '', maxlength: 300 },
    content: { type: String, required: true }, // markdown
    coverImage: { type: String, default: '' },
    category: { type: String, required: true, index: true, lowercase: true },
    tags: { type: [String], default: [], index: true },
    author: { type: String, default: 'CineMuse Editorial' },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    keywords: { type: [String], default: [] },
    affiliateLinks: {
      type: [
        {
          label: String,
          url: String,
          provider: String, // amazon, netflix, etc
        },
      ],
      default: [],
    },
    views: { type: Number, default: 0 },
    featured: { type: Boolean, default: false, index: true },
    trending: { type: Boolean, default: false, index: true },
    published: { type: Boolean, default: true, index: true },
    publishedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

// Text index for search
PostSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text' });
PostSchema.index({ category: 1, publishedAt: -1 });
PostSchema.index({ publishedAt: -1 });

export default mongoose.models.Post || mongoose.model('Post', PostSchema);
