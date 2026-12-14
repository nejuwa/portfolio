import { connectDB, Project, Skill, Certificate } from './db.js';
import mongoose from 'mongoose';

const projects = [
  {
    sort_order: 1,
    visual_type: 'gasha',
    image_url: '/images/pic1.jpg',
    category: 'Featured Full-Stack',
    title: 'Gasha — GBV Reporting & Support',
    summary:
      'Survivor-centered reporting and multi-agency case triage platform built for real-world deployment in Ethiopia.',
    architecture_notes:
      'Implements Quick SOS emergency geolocation, screen-reader-first accessibility, true application-layer AES-256 encryption at rest, Supabase RLS isolation, and authenticated portals for Medical, Legal, and Police responders.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Supabase RLS', 'AES-256'],
    github_url: 'https://github.com/nejuwa/GBV-report',
    live_url: 'https://gbv-report-five.vercel.app/'
  },
  {
    sort_order: 2,
    visual_type: 'gym',
    image_url: '/images/pic2.png',
    category: 'Full-Stack',
    title: 'GYMMIS',
    summary:
      'High-throughput Python solver suite for prefix/suffix XOR partitioning and competitive programming.',
    architecture_notes:
      'Reduces quadratic subarray queries to linear O(N) prefix-XOR state transitions with deterministic test harnesses.',
    stack: ['Typescript', 'Postgresql', 'Next.js'],
    github_url: 'https://github.com/nejuwa/GYM',
    live_url: 'https://gym-alpha-inky.vercel.app/'
  },
  {
    sort_order: 3,
    visual_type: 'rag',
    image_url: '/images/pic3.png',
    category: 'Full-Stack',
    title: 'RAG system',
    summary:
      'Full-stack Retrieval-Augmented Generation platform for ingesting custom documents, running semantic vector search, and generating context-grounded AI answers with source citations.',
    architecture_notes:
      'Combines a Python embedding and chunking pipeline with PostgreSQL vector storage and a TypeScript frontend for document indexing, cosine similarity retrieval, and low-hallucination LLM responses.',
    stack: ['Typescript', 'python'],
    github_url: 'https://github.com/nejuwa/RAG',
    live_url: 'https://rag-lemon-two.vercel.app/'
  },
  {
    sort_order: 4,
    visual_type: 'chatbot',
    image_url: '/images/pic5.png',
    category: 'AI & Full-Stack',
    title: 'AI Conversational Chatbot',
    summary:
      'Interactive conversational AI web application supporting real-time multi-turn dialogue, persistent chat history, and responsive streaming responses.',
    architecture_notes:
      'Built with a modern React/Next.js frontend connected to LLM inference APIs with asynchronous response streaming, conversation context management, and clean markdown rendering.',
    stack: ['TypeScript', 'React', 'Next.js', 'LLM API'],
    github_url: 'https://github.com/nejuwa/Chatbot',
    live_url: 'https://chatbot-nu-nine-76.vercel.app/'
  }
];

const skills = [
  { sort_order: 1, name: 'React & Modern UI / 3D CSS', proficiency: 94 },
  { sort_order: 2, name: 'JavaScript / TypeScript', proficiency: 91 },
  { sort_order: 3, name: 'Node.js & REST APIs', proficiency: 86 },
  { sort_order: 4, name: 'PostgreSQL & Supabase RLS', proficiency: 84 },
  { sort_order: 5, name: 'Python (Algorithms & XOR)', proficiency: 89 }
];

const certificates = [
  {
    sort_order: 1,
    title: 'Full-Stack Web Engineering',
    issuer_year: 'Track 1 Distinction · 2026',
    credential_url: 'https://github.com/nejuwa/GBV-report',
    details:
      'Took a product from zero to production: designed the Gasha GBV reporting platform end-to-end — React frontend, Node.js/Express API, PostgreSQL schema with Supabase Row-Level Security, and AES-256 application-layer encryption — then deployed and iterated on it live.'
  },
  {
    sort_order: 2,
    title: 'Software Testing & Traceability',
    issuer_year: 'Software Engineering Coursework · 2026',
    credential_url: 'https://github.com/nejuwa',
    details:
      'Built deterministic test harnesses for the Python XOR solver suite and practiced requirement-to-implementation traceability — mapping specs to code, isolating edge cases, and debugging across frontend/backend boundaries before release.'
  },
  {
    sort_order: 3,
    title: 'Algorithmic Problem Solving in Python',
    issuer_year: 'Competitive Programming · 2026',
    credential_url: 'https://github.com/nejuwa',
    details:
      'Trained daily on prefix/suffix XOR partitioning and data-structure problems, reducing quadratic queries to O(N) state transitions — then applied the same algorithmic discipline to real features like SOS geolocation routing in Gasha.'
  },
  {
    sort_order: 4,
    title: 'Mobile App Developer',
    issuer_year: '2025 · 2026',
    credential_url: 'https://github.com/nejuwa',
    details:
      'Built cross-platform and mobile-first applications using Flutter, Dart, and React, focusing on responsive layouts, screen-reader accessibility, and low-latency features like one-tap SOS geolocation sharing and direct hotline dialing in Gasha.'
  }
];

try {
  await connectDB();
  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Certificate.deleteMany({})
  ]);
  await Promise.all([
    Project.insertMany(projects),
    Skill.insertMany(skills),
    Certificate.insertMany(certificates)
  ]);
  console.log(`Seeded ${projects.length} projects, ${skills.length} skills, ${certificates.length} certificates.`);
} catch (err) {
  console.error('Seed failed:', err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
