-- Enable UUID extension
create extension if not exists "pgcrypto";

-- 1. Projects Table
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  category text not null,
  title text not null,
  summary text not null,
  architecture_notes text not null,
  stack text[] not null default '{}',
  github_url text not null,
  live_url text default '',
  created_at timestamptz not null default now()
);

-- 2. Skills Table
create table if not exists public.portfolio_skills (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  name text not null,
  proficiency int not null check (proficiency >= 0 and proficiency <= 100),
  category text not null default 'Core'
);

-- 3. Certificates & Milestones Table
create table if not exists public.portfolio_certificates (
  id uuid primary key default gen_random_uuid(),
  sort_order int not null default 0,
  title text not null,
  issuer_year text not null,
  credential_url text not null default '#'
);

-- 4. Contact Messages Table
create table if not exists public.portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row-Level Security (RLS)
alter table public.portfolio_projects enable row level security;
alter table public.portfolio_skills enable row level security;
alter table public.portfolio_certificates enable row level security;
alter table public.portfolio_messages enable row level security;

-- Public read access for showcase data
create policy "Public read projects" on public.portfolio_projects for select using (true);
create policy "Public read skills" on public.portfolio_skills for select using (true);
create policy "Public read certs" on public.portfolio_certificates for select using (true);

-- Public insert-only for contact messages (only service_role can read/manage)
create policy "Public submit contact" on public.portfolio_messages for insert with check (true);

-- Seed Data for Nejat Mussa (@nejuwa)
insert into public.portfolio_projects (sort_order, category, title, summary, architecture_notes, stack, github_url, live_url)
values
(1, 'Featured Full-Stack', 'Gasha — GBV Reporting & Support', 'Survivor-centered reporting and multi-agency case triage platform built for real-world deployment in Ethiopia.', 'Implements Quick SOS emergency geolocation, screen-reader-first accessibility, true application-layer AES-256 encryption at rest, Supabase RLS isolation, and authenticated portals for Medical, Legal, and Police responders.', array['React', 'Node.js', 'PostgreSQL', 'Supabase RLS', 'AES-256'], 'https://github.com/nejuwa/GBV-report', 'https://github.com/nejuwa/GBV-report'),
(2, 'Algorithmic Systems', 'Bitwise XOR & Sequence Engine', 'High-throughput Python solver suite for prefix/suffix XOR partitioning, grid optimization, and competitive programming.', 'Reduces quadratic subarray queries to linear O(N) prefix-XOR state transitions with deterministic test harnesses and automated edge-case stress testing.', array['Python', 'Bitwise Math', 'Algorithms', 'CLI'], 'https://github.com/nejuwa', ''),
(3, 'UI & 3D Architecture', 'Velvet 3D Component Studio', 'Responsive WebGL and CSS-3D interface toolkit pairing velvet-rose themes with tactile draggable micro-interactions.', 'Combines Three.js wireframe polyhedra, pointer-parallax cards, GPU-accelerated 3D perspective carousels, and WCAG-compliant contrast ratios.', array['Three.js', 'React', 'CSS 3D', 'A11y'], 'https://github.com/nejuwa', ''),
(4, 'Software Engineering', 'Traceability & Testing Lab', 'Academic and production tooling for forward/backward requirements traceability and pessimistic stopping rules.', 'Maps every requirement from specification to integration test assertions while estimating residual defect density.', array['TypeScript', 'Express', 'SQL', 'QA Metrics'], 'https://github.com/nejuwa', '');

insert into public.portfolio_skills (sort_order, name, proficiency, category)
values
(1, 'React & Modern UI / 3D CSS', 94, 'Frontend'),
(2, 'JavaScript / TypeScript', 91, 'Frontend'),
(3, 'Node.js & REST APIs', 86, 'Backend'),
(4, 'PostgreSQL & Supabase RLS', 84, 'Backend'),
(5, 'Python (Algorithms & XOR)', 89, 'Core'),
(6, 'App-Layer Encryption & Security', 82, 'Security');

insert into public.portfolio_certificates (sort_order, title, issuer_year, credential_url)
values
(1, 'Full-Stack Web Engineering', 'Track 1 Distinction · 2026', 'https://github.com/nejuwa'),
(2, 'Software Testing & Traceability', 'Software Engineering Coursework · 2026', 'https://github.com/nejuwa'),
(3, 'Algorithmic Problem Solving in Python', 'Competitive Programming · 2026', 'https://github.com/nejuwa');