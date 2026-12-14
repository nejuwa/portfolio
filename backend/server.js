import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { connectDB, Project, Skill, Certificate, Message } from './db.js';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '50kb' }));

// Simple admin guard for adding projects or reading inbox messages
function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || token !== process.env.ADMIN_SECRET_TOKEN) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Connect to MongoDB before serving requests
try {
  await connectDB();
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', owner: 'Nejat Mussa (@nejuwa)', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// GET full portfolio payload (projects, skills, certificates)
app.get('/api/portfolio', async (_req, res) => {
  try {
    const [projects, skills, certificates] = await Promise.all([
      Project.find().sort({ sort_order: 1 }).lean(),
      Skill.find().sort({ sort_order: 1 }).lean(),
      Certificate.find().sort({ sort_order: 1 }).lean()
    ]);

    res.json({ projects, skills, certificates });
  } catch (err) {
    console.error('Portfolio fetch error:', err.message);
    res.status(500).json({ error: 'Failed to load portfolio data' });
  }
});

// POST interactive Python-style Bitwise XOR Partition Solver API
app.post('/api/tools/xor-solve', (req, res) => {
  const { numbers } = req.body;
  if (!Array.isArray(numbers) || numbers.length < 2 || numbers.length > 500) {
    return res.status(400).json({ error: 'Provide an array of 2 to 500 integers.' });
  }

  const nums = numbers.map((n) => Number(n) | 0);
  const totalXor = nums.reduce((acc, v) => acc ^ v, 0);

  let prefix = 0;
  let bestSplit = 0;
  let maxScore = -Infinity;
  const splits = [];

  for (let i = 0; i < nums.length - 1; i++) {
    prefix ^= nums[i];
    const suffix = totalXor ^ prefix;
    const score = prefix + suffix;
    splits.push({ index: i, leftXor: prefix, rightXor: suffix, combinedScore: score });
    if (score > maxScore) {
      maxScore = score;
      bestSplit = i;
    }
  }

  res.json({
    inputLength: nums.length,
    totalXor,
    bestSplitIndex: bestSplit,
    maxCombinedScore: maxScore,
    splits
  });
});

// POST contact message
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  try {
    const doc = await Message.create({
      sender_name: name.trim(),
      sender_email: email.trim(),
      subject: (subject || 'Portfolio Inquiry').trim(),
      message: message.trim()
    });

    res.status(201).json({ success: true, id: doc._id });
  } catch (err) {
    console.error('Contact submit error:', err.message);
    res.status(500).json({ error: 'Could not save message' });
  }
});

// ADMIN: List inbox messages
app.get('/api/admin/messages', requireAdmin, async (_req, res) => {
  try {
    const messages = await Message.find().sort({ created_at: -1 }).lean();
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADMIN: Add a new project to the 3D carousel
app.post('/api/admin/projects', requireAdmin, async (req, res) => {
  const { sort_order, visual_type, image_url, category, title, summary, architecture_notes, stack, github_url, live_url } = req.body;
  try {
    const project = await Project.create({
      sort_order: sort_order || 99,
      visual_type: visual_type || '',
      image_url: image_url || '',
      category, title, summary, architecture_notes,
      stack: Array.isArray(stack) ? stack : [],
      github_url, live_url
    });
    res.status(201).json({ project });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Nejat Portfolio API listening on http://localhost:${PORT}`);
});
