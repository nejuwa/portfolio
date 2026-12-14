import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const ProjectSchema = new mongoose.Schema({
  sort_order: { type: Number, default: 0 },
  visual_type: { type: String, default: '' },
  image_url: { type: String, default: '' },
  category: { type: String, required: true },
  title: { type: String, required: true },
  summary: { type: String, required: true },
  architecture_notes: { type: String, default: '' },
  stack: { type: [String], default: [] },
  github_url: { type: String, default: '' },
  live_url: { type: String, default: '' },
  created_at: { type: Date, default: Date.now }
});

const SkillSchema = new mongoose.Schema({
  sort_order: { type: Number, default: 0 },
  name: { type: String, required: true },
  proficiency: { type: Number, min: 0, max: 100, required: true },
  category: { type: String, default: 'Core' }
});

const CertificateSchema = new mongoose.Schema({
  sort_order: { type: Number, default: 0 },
  title: { type: String, required: true },
  issuer_year: { type: String, required: true },
  credential_url: { type: String, default: '#' },
  details: { type: String, default: '' }
});

const MessageSchema = new mongoose.Schema({
  sender_name: { type: String, required: true },
  sender_email: { type: String, required: true },
  subject: { type: String, default: 'Portfolio Inquiry' },
  message: { type: String, required: true },
  is_read: { type: Boolean, default: false },
  created_at: { type: Date, default: Date.now }
});

export const Project = mongoose.model('Project', ProjectSchema, 'portfolio_projects');
export const Skill = mongoose.model('Skill', SkillSchema, 'portfolio_skills');
export const Certificate = mongoose.model('Certificate', CertificateSchema, 'portfolio_certificates');
export const Message = mongoose.model('Message', MessageSchema, 'portfolio_messages');

export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio';

export async function connectDB() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');
}
