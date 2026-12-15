import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const WEB3FORMS_ACCESS_KEY = 'dbf1ac97-8065-4838-8fd3-c0be6b1c9ad9';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const API_BASE = import.meta.env.VITE_API_URL || '';

const SOCIAL_LINKS = {
  telegram: 'https://t.me/haysemm',
  linkedin: 'https://www.linkedin.com/in/nejat-mussa-91057235b/',
  github: 'https://github.com/nejuwa',
  email: 'mailto:nejatmussa605@gmail.com'
};

const THEME_3D_TOKENS = {
  roseLight: {
    id: 'roseLight',
    ariaLabel: 'Switch to Light Mode',
    particlePrimary: 0xE11D48,
    particleSecondary: 0xEC4899,
    ringColor: 0xDB2777,
    starColor: 0xE11D48
  },
  velvetDark: {
    id: 'velvetDark',
    ariaLabel: 'Switch to Dark Mode',
    particlePrimary: 0xFB7185,
    particleSecondary: 0xE879F9,
    ringColor: 0xC084FC,
    starColor: 0xFDF2F8
  }
};

function ProjectVisual({ type, title, imageUrl }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={`${title} preview`}
        className="project-media-fill"
        onError={() => setImgFailed(true)}
      />
    );
  }

  if (type === 'gasha') {
    return (
      <svg
        viewBox="0 0 260 340"
        preserveAspectRatio="xMidYMid slice"
        className="project-media-fill"
        role="img"
        aria-label={`${title} preview`}
      >
        <defs>
          <linearGradient id="gashaBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E11D48" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#DB2777" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <rect width="260" height="340" fill="url(#gashaBg)" />
        <rect
          x="18"
          y="20"
          width="224"
          height="175"
          rx="14"
          fill="var(--surface-solid)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <circle cx="34" cy="36" r="4" fill="#FB7185" />
        <circle cx="46" cy="36" r="4" fill="#FBBF24" />
        <circle cx="58" cy="36" r="4" fill="#34D399" />
        <rect x="74" y="31" width="110" height="10" rx="5" fill="var(--accent-soft)" />
        <circle cx="130" cy="95" r="28" fill="var(--accent-soft)" />
        <circle cx="130" cy="95" r="18" fill="var(--accent)" />
        <text
          x="130"
          y="99"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
          fontFamily="monospace"
        >
          SOS
        </text>
        <rect x="42" y="138" width="176" height="14" rx="7" fill="var(--surface-alt)" stroke="var(--border)" />
        <rect x="52" y="142" width="92" height="6" rx="3" fill="var(--accent)" />
        <rect x="42" y="160" width="176" height="14" rx="7" fill="var(--surface-alt)" stroke="var(--border)" />
        <rect x="52" y="164" width="118" height="6" rx="3" fill="var(--accent-secondary)" />
      </svg>
    );
  }

  if (type === 'gym') {
    return (
      <svg
        viewBox="0 0 260 340"
        preserveAspectRatio="xMidYMid slice"
        className="project-media-fill"
        role="img"
        aria-label={`${title} preview`}
      >
        <defs>
          <linearGradient id="algoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#E11D48" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <rect width="260" height="340" fill="url(#algoBg)" />
        <rect
          x="18"
          y="20"
          width="224"
          height="175"
          rx="14"
          fill="var(--surface-solid)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3].map((idx) => {
          const x = 32 + idx * 51;
          const active = idx <= 1;
          return (
            <g key={idx}>
              <rect
                x={x}
                y="42"
                width="42"
                height="42"
                rx="9"
                fill={active ? 'var(--accent)' : 'var(--surface-alt)'}
                stroke="var(--border-strong)"
              />
              <text
                x={x + 21}
                y="67"
                textAnchor="middle"
                fill={active ? '#FFFFFF' : 'var(--text-primary)'}
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                {['0x03', '0x08', '0x02', '0x06'][idx]}
              </text>
            </g>
          );
        })}
        <rect x="32" y="104" width="196" height="68" rx="10" fill="var(--surface-alt)" stroke="var(--border)" />
        <rect x="46" y="120" width="96" height="9" rx="4.5" fill="var(--accent)" />
        <rect x="46" y="138" width="144" height="9" rx="4.5" fill="var(--accent-secondary)" opacity="0.85" />
        <text
          x="214"
          y="159"
          textAnchor="end"
          fill="var(--text-primary)"
          fontSize="11"
          fontWeight="700"
          fontFamily="monospace"
        >
          O(N) XOR
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 340"
      preserveAspectRatio="xMidYMid slice"
      className="project-media-fill"
      role="img"
      aria-label={`${title} preview`}
    >
      <defs>
        <linearGradient id="uiBg" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FB7185" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#E879F9" stopOpacity="0.34" />
        </linearGradient>
      </defs>
      <rect width="260" height="340" fill="url(#uiBg)" />
      <rect
        x="18"
        y="20"
        width="224"
        height="175"
        rx="14"
        fill="var(--surface-solid)"
        stroke="var(--border-strong)"
        strokeWidth="1.5"
      />
      <polygon
        points="130,36 184,66 184,124 130,154 76,124 76,66"
        fill="var(--accent-soft)"
        stroke="var(--accent)"
        strokeWidth="2"
      />
      <polyline points="76,66 130,96 184,66" fill="none" stroke="var(--accent-secondary)" strokeWidth="1.8" />
      <line x1="130" y1="96" x2="130" y2="154" stroke="var(--accent)" strokeWidth="1.8" />
      <circle cx="96" cy="174" r="8" fill="#E11D48" />
      <circle cx="120" cy="174" r="8" fill="#FB7185" />
      <circle cx="144" cy="174" r="8" fill="#E879F9" />
      <circle cx="168" cy="174" r="8" fill="#C084FC" />
    </svg>
  );
}

const FALLBACK_DATA = {
  projects: [
    {
      id: '1',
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
      id: '2',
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
      id: '3',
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
      id: '4',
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
  ],
  skills: [
    { id: 's1', name: 'React & Modern UI / 3D CSS', proficiency: 94 },
    { id: 's2', name: 'JavaScript / TypeScript', proficiency: 91 },
    { id: 's3', name: 'Node.js & REST APIs', proficiency: 86 },
    { id: 's4', name: 'PostgreSQL & Supabase RLS', proficiency: 84 },
    { id: 's5', name: 'Python (Algorithms & XOR)', proficiency: 89 }
  ],
  certificates: [
    {
      id: 'c1',
      title: 'Full-Stack Web Engineering',
      issuer_year: 'Track 1 Distinction · 2026',
      credential_url: 'https://github.com/nejuwa/GBV-report',
      details:
        'Took a product from zero to production: designed the Gasha GBV reporting platform end-to-end — React frontend, Node.js/Express API, PostgreSQL schema with Supabase Row-Level Security, and AES-256 application-layer encryption — then deployed and iterated on it live.'
    },
    {
      id: 'c2',
      title: 'Software Testing & Traceability',
      issuer_year: 'Software Engineering Coursework · 2026',
      credential_url: 'https://github.com/nejuwa',
      details:
        'Built deterministic test harnesses for the Python XOR solver suite and practiced requirement-to-implementation traceability — mapping specs to code, isolating edge cases, and debugging across frontend/backend boundaries before release.'
    },
    {
      id: 'c3',
      title: 'Algorithmic Problem Solving in Python',
      issuer_year: 'Competitive Programming · 2026',
      credential_url: 'https://github.com/nejuwa',
      details:
        'Trained daily on prefix/suffix XOR partitioning and data-structure problems, reducing quadratic queries to O(N) state transitions — then applied the same algorithmic discipline to real features like SOS geolocation routing in Gasha.'
    },
    {
  id: 'c4',
  title: 'Mobile App Developer',
  issuer_year: '2025 · 2026',
  credential_url: 'https://github.com/nejuwa',
  details:
    'Built cross-platform and mobile-first applications using Flutter, Dart, and React, focusing on responsive layouts, screen-reader accessibility, and low-latency features like one-tap SOS geolocation sharing and direct hotline dialing in Gasha.'
}
  ]
};

const JOURNEY = {
  total: '3+ Years',
  subtitle: 'of continuous building, shipping, and sharpening the craft',
  steps: [
    {
      year: '2023',
      title: 'Foundations & Problem Solving',
      points: [
        'Started with Python — syntax, data structures, and core programming logic',
        'Began competitive programming to build algorithmic intuition',
        'Learned HTML, CSS, and JavaScript fundamentals to understand how the web works'
      ]
    },
    {
      year: '2024',
      title: 'Web Development & First Products',
      points: [
        'Went deep on JavaScript/TypeScript and React component architecture',
        'Built and deployed first full web applications with REST APIs',
        'Explored mobile development with Dart and Flutter for cross-platform apps'
      ]
    },
    {
      year: '2025',
      title: 'Full-Stack Engineering',
      points: [
        'Mastered Node.js/Express backends and PostgreSQL data modeling',
        'Integrated Supabase (auth, storage, Row-Level Security) into real products',
        'Adopted DevOps practices — Docker, CI/CD, and automated deployments — and shipped this portfolio'
      ]
    },
    {
      year: '2026',
      title: 'Production-Grade Systems & 3D Interfaces',
      points: [
        'Started Gasha — a survivor-centered GBV reporting platform — end to end',
        'Added application-layer AES-256 encryption and secure data pipelines to Gasha',
        'Built responsive 3D UIs with Three.js, CSS-3D, and WCAG accessibility',
      ]
    }
  ]
};

const STACK_CATEGORIES = [
  {
    label: 'Languages',
    color: '#E11D48',
    icons: 'https://skillicons.dev/icons?i=python,typescript,javascript,cpp,java,php,dart,bash'
  },
  {
    label: 'Frontend, Mobile & UI Design',
    color: '#EC4899',
    icons: 'https://skillicons.dev/icons?i=react,nextjs,flutter,html,css,tailwind,vite,figma'
  },
  {
    label: 'Backend & Frameworks',
    color: '#8B5CF6',
    icons: 'https://skillicons.dev/icons?i=nodejs,express,laravel,prisma'
  },
  {
    label: 'Databases & Caching',
    color: '#0EA5E9',
    icons: 'https://skillicons.dev/icons?i=postgres,mysql,mongodb,supabase,firebase,redis'
  },
  {
    label: 'DevOps, Cloud & Tools',
    color: '#F59E0B',
    icons: 'https://skillicons.dev/icons?i=docker,kubernetes,githubactions,aws,vercel,netlify,nginx,linux,git,github,postman'
  }
];

export default function App() {
  const [themeKey, setThemeKey] = useState('roseLight');
  const [portfolio, setPortfolio] = useState(FALLBACK_DATA);
  const [curIndex, setCurIndex] = useState(0);
  const [rotDeg, setRotDeg] = useState(0);
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrollDepth, setScrollDepth] = useState(0);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [contactStatus, setContactStatus] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  );

  const canvasRef = useRef(null);
  const materialsRef = useRef({});

  // Sync body class and Three.js materials whenever roseLight / velvetDark changes
  useEffect(() => {
    document.body.classList.remove('theme-roseLight', 'theme-velvetDark');
    document.body.classList.add(`theme-${themeKey}`);

    const tokens = THEME_3D_TOKENS[themeKey];
    if (materialsRef.current.icoMat) {
      materialsRef.current.icoMat.color.setHex(tokens.particlePrimary);
      materialsRef.current.outerMat.color.setHex(tokens.particleSecondary);
      materialsRef.current.ringMat.color.setHex(tokens.ringColor);
      materialsRef.current.starMat.color.setHex(tokens.starColor);
    }
  }, [themeKey]);

  // Track mobile breakpoint for carousel sizing + close drawer on resize/Escape
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => {
      setIsNarrow(e.matches);
      if (!e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Subtle scale/recede effect on Page 1 as Page 2 slides up over it
  useEffect(() => {
    const onScroll = () => {
      const ratio = Math.min(window.scrollY / (window.innerHeight * 0.85), 1);
      setScrollDepth(ratio);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Fetch portfolio records from Express + Supabase backend while preserving local image_url and live_url fallbacks
  useEffect(() => {
    fetch(`${API_BASE}/api/portfolio`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        if (data?.projects?.length) {
          const enriched = data.projects.map((proj, idx) => ({
            ...proj,
            visual_type: proj.visual_type || ['gasha', 'gym', 'ui3d'][idx % 3],
            image_url: proj.image_url || FALLBACK_DATA.projects[idx]?.image_url || '',
            live_url: proj.live_url || FALLBACK_DATA.projects[idx]?.live_url || ''
          }));
          setPortfolio({ ...data, projects: enriched });
        }
      })
      .catch(() => {});
  }, []);

  // Cursor-sensitive 3D Three.js background
  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    const grp = new THREE.Group();
    scene.add(grp);

    const initialTokens = THEME_3D_TOKENS.roseLight;

    const icoMat = new THREE.LineBasicMaterial({
      color: initialTokens.particlePrimary,
      transparent: true,
      opacity: 0.85
    });
    const outerMat = new THREE.LineBasicMaterial({
      color: initialTokens.particleSecondary,
      transparent: true,
      opacity: 0.55
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: initialTokens.ringColor,
      transparent: true,
      opacity: 0.5
    });

    const ico = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.75, 1)),
      icoMat
    );
    const outer = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.OctahedronGeometry(2.65, 0)),
      outerMat
    );
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.35, 0.014, 8, 120), ringMat);
    ring.rotation.x = 1.2;
    grp.add(ico, outer, ring);

    const starCount = 520;
    const pos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) pos[i] = (Math.random() - 0.5) * 24;
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const starMat = new THREE.PointsMaterial({
      color: initialTokens.starColor,
      size: 0.04,
      transparent: true,
      opacity: 0.65
    });
    const pts = new THREE.Points(pg, starMat);
    scene.add(pts);

    materialsRef.current = { icoMat, outerMat, ringMat, starMat };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);
    onResize();

    let mx = 0, my = 0, spinning = false, lx = 0, ly = 0, vx = 0, vy = 0;
    const onMouseMove = (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      if (spinning) {
        vy += (e.clientX - lx) * 0.0008;
        vx += (e.clientY - ly) * 0.0008;
        lx = e.clientX;
        ly = e.clientY;
      }
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (!t) return;
      mx = t.clientX / window.innerWidth - 0.5;
      my = t.clientY / window.innerHeight - 0.5;
    };
    const onMouseDown = (e) => {
      if (e.target.closest('a,button,input,textarea,.slab,.cert,.info,nav,.overlay-sheet,.modal-box')) return;
      spinning = true;
      lx = e.clientX;
      ly = e.clientY;
    };
    const onMouseUp = () => (spinning = false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      const wide = window.innerWidth > 920;

      grp.position.x += ((wide ? 3.0 : 0) - grp.position.x) * 0.05;
      grp.position.y += ((wide ? 0 : 1.7) - grp.position.y) * 0.05;
      const targetScale = wide ? 1 : 0.62;
      grp.scale.setScalar(grp.scale.x + (targetScale - grp.scale.x) * 0.05);

      vx *= 0.94;
      vy *= 0.94;
      ico.rotation.x += 0.004 + vx;
      ico.rotation.y += 0.006 + vy;
      outer.rotation.x -= 0.003 + vx * 0.6;
      outer.rotation.y -= 0.002 + vy * 0.6;
      ring.rotation.z = t * 0.2 + window.scrollY * 0.002;

      grp.rotation.y += (mx * 0.95 - grp.rotation.y) * 0.06;
      grp.rotation.x += (my * 0.7 - grp.rotation.x) * 0.06;
      pts.rotation.y = t * 0.02 + window.scrollY * 0.0004;
      pts.position.x = -mx * 0.6;
      pts.position.y = my * 0.4;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus('Sending...');
    const formData = new FormData(e.target);
    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (!res.ok || data.success !== true) {
        throw new Error(data.message || 'Submission failed');
      }
      setContactStatus("Message sent — I'll get back to you soon.");
      setContactForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setContactStatus('Could not send message. Please try again later.');
    }
  };

  const projects = portfolio.projects;
  const N = projects.length;
  const step = 360 / N;
  const projectCategories = projects.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  const radius = isNarrow
    ? Math.round(95 / Math.tan(Math.PI / N)) + 30
    : Math.round(150 / Math.tan(Math.PI / N)) + 60;
  const currentProject = projects[curIndex] || projects[0];

  const rotateCarousel = (dir) => {
    setCurIndex((prev) => (prev + dir + N) % N);
    setRotDeg((prev) => prev - dir * step);
  };

  return (
    <>
      <div className="ambient-orb one" aria-hidden="true" />
      <div className="ambient-orb two" aria-hidden="true" />

      {/* Cursor-Reactive 3D Canvas */}
      <canvas id="bg" ref={canvasRef} />

      {/* Top Navigation Menu */}
      <nav>
        <a href="#top" className="brand">
          <span className="brand-badge">NM</span>
          <span>Nejat Mussa</span>
        </a>
        <div className="nav-links">
          <button className="nav-item" onClick={() => scrollToSection('profile')}>Profile</button>
          <button className="nav-item" onClick={() => scrollToSection('skills')}>Skills</button>
          <button className="nav-item" onClick={() => scrollToSection('projects')}>Projects</button>
          <button className="nav-item" onClick={() => scrollToSection('journey')}>Journey</button>
          <button className="nav-item" onClick={() => scrollToSection('certificates')}>Credentials</button>
          <button className="nav-item" onClick={() => scrollToSection('contact')}>Contact</button>
          <button className="nav-item" onClick={() => setResumeOpen(true)}>Resume</button>
        </div>

        <div className="nav-right">
          <div className="theme-switcher" role="group" aria-label="Light and Dark Theme Switcher">
            <button
              type="button"
              className={themeKey === 'roseLight' ? 'active' : ''}
              onClick={() => setThemeKey('roseLight')}
              aria-pressed={themeKey === 'roseLight'}
              aria-label={THEME_3D_TOKENS.roseLight.ariaLabel}
              title={THEME_3D_TOKENS.roseLight.ariaLabel}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '6px 9px' }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            </button>

            <button
              type="button"
              className={themeKey === 'velvetDark' ? 'active' : ''}
              onClick={() => setThemeKey('velvetDark')}
              aria-pressed={themeKey === 'velvetDark'}
              aria-label={THEME_3D_TOKENS.velvetDark.ariaLabel}
              title={THEME_3D_TOKENS.velvetDark.ariaLabel}
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '6px 9px' }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="nav-burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu">
        <button className="mobile-link" onClick={() => { scrollToSection('profile'); setMenuOpen(false); }}>Profile</button>
        <button className="mobile-link" onClick={() => { scrollToSection('skills'); setMenuOpen(false); }}>Skills</button>
        <button className="mobile-link" onClick={() => { scrollToSection('projects'); setMenuOpen(false); }}>Projects</button>
        <button className="mobile-link" onClick={() => { scrollToSection('journey'); setMenuOpen(false); }}>Journey</button>
        <button className="mobile-link" onClick={() => { scrollToSection('certificates'); setMenuOpen(false); }}>Credentials</button>
        <button className="mobile-link" onClick={() => { scrollToSection('contact'); setMenuOpen(false); }}>Contact</button>
        <button className="mobile-link mobile-link-cta" onClick={() => { setResumeOpen(true); setMenuOpen(false); }}>Resume</button>
      </div>

      {/* PAGE 1: Sticky 3D Interactive Dashboard Entry */}
      <header
        id="top"
        className="dashboard-stage"
        style={{
          transform: `scale(${1 - scrollDepth * 0.04}) translateY(${-scrollDepth * 24}px)`,
          opacity: 1 - scrollDepth * 0.35
        }}
      >
        <div className="col">
          <div className="hero-badges">
            <span className="open-badge"><i className="pulse-dot" />Open to work</span>
            <span className="status-pill">Full-Stack &amp; Backend Developer</span>
          </div>
          <h1>
            <span className="gradient-name">Nejat Mussa</span>
          </h1>
          <p className="lead">
            Crafting accessible, encrypted full-stack platforms, algorithmic Python systems, and responsive 3D web interfaces.
          </p>
          <div className="btns">
            <button className="btn p" onClick={() => setResumeOpen(true)}>
              Download Resume
            </button>
            <button className="btn" onClick={() => scrollToSection('profile')}>
              Explore My Profile ↓
            </button>
          </div>
          <div className="social-icons" aria-label="Contact and social links">
            <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452z" />
              </svg>
            </a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
            <a href={SOCIAL_LINKS.email} aria-label="Email">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
        <div className="scroll-cue">
          <span>Move cursor to interact with 3D mesh · Scroll down to lift profile sheet ↑</span>
        </div>
      </header>

      {/* PAGE 2: Rising Overlay Sheet */}
      <main className="overlay-sheet">
        <div className="sheet-handle" />

        {/* Protected Developer Ownership & About Me */}
        <section id="profile" className="sheet-section">
          <div className="legal-card">
            <span className="legal-badge">
              © 2026 Nejat Mussa · Verified Developer &amp; Intellectual Property Notice
            </span>
            <h2>About Me &amp; Protected Portfolio</h2>
            <p style={{ marginTop: 12 }}>
              I am <strong><span className="gradient-name">Nejat Mussa</span> (@nejuwa)</strong>, a full-stack backend developer and Software Engineer based in Addis Ababa, Ethiopia.
              All original software architectures, interface designs, cryptographic workflows, and case studies presented in this portfolio
              are authored and legally protected under <strong>© 2026 Nejat Mussa. All rights reserved.</strong>
            </p>
            <p style={{ marginTop: 12 }}>
              My engineering work focuses on survivor-centered security specializing in designing fault-tolerant backend architectures, secure data pipelines,
               and responsive, accessible web applications. I combine deep algorithmic foundations from competitive programming with modern DevOps and CI/CD automation to ship production-grade software that scales reliably.
            </p>
           <div className="facts">
          <div className="fact-box">
          <b>Web developer</b>
          <small>React · Node.js · Three.js</small>
          </div>
          <div className="fact-box">
          <b>Mobile app developer</b>
          <small>Cross-platform Apps</small>
          </div>
          <div className="fact-box">
          <b>Competitive programmer</b>
          <small>Python · O(N) Algorithms</small>
          </div>
          </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="sheet-section">
          <div className="col">
            <div className="eyebrow">Capabilities</div>
            <h2>Technical Stack &amp; Disciplines</h2>
            <div className="skill-card">
              {portfolio.skills.map((s) => (
                <div className="skill" key={s.id}>
                  <div className="row">
                    <span>{s.name}</span>
                    <span>{s.proficiency}%</span>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${s.proficiency}%` }} />
                  </div>
                </div>
              ))}
              <div className="tech-categories">
                {STACK_CATEGORIES.map((cat) => (
                  <div
                    className="tech-category"
                    key={cat.label}
                    style={{ '--cat-color': cat.color }}
                  >
                    <small>{cat.label}</small>
                    <img src={cat.icons} alt={cat.label} loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3D Rotating Projects Carousel WITH LIVE DEMO IMAGE LINK + BOX-FITTED IMAGES + HOVER / ACTIVE EFFECTS */}
        <section id="projects" className="sheet-section">
          <div className="eyebrow">Selected Work</div>
          <h2>3D Project Showcase</h2>
          <div className="project-summary">
            <span className="project-total">{N} Project{N === 1 ? '' : 's'}</span>
            <div className="project-cats">
              {Object.entries(projectCategories).map(([cat, count]) => (
                <span className="project-cat" key={cat}>
                  {cat} · {count}
                </span>
              ))}
            </div>
          </div>
          <div className="stage">
            <div className="info">
              {currentProject.live_url ? (
                <a
                  href={currentProject.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="info-preview-link"
                  aria-label={`Open live demo for ${currentProject.title}`}
                  title="Open Live Demo"
                >
                  <ProjectVisual
                    type={currentProject.visual_type}
                    title={currentProject.title}
                    imageUrl={currentProject.image_url}
                  />
                  <span className="live-demo-badge">Live Demo ↗</span>
                </a>
              ) : (
                <div className="info-preview-box">
                  <ProjectVisual
                    type={currentProject.visual_type}
                    title={currentProject.title}
                    imageUrl={currentProject.image_url}
                  />
                </div>
              )}

              <div className="eyebrow">
                {currentProject.category} · {curIndex + 1} of {N}
              </div>
              <h3>{currentProject.title}</h3>
              <p>{currentProject.summary}</p>
              <div className="tags">
                {currentProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="btns">
                <button className="btn p" onClick={() => setActiveProjectModal(currentProject)}>
                  Architecture Details
                </button>
                <a className="btn" href={currentProject.github_url} target="_blank" rel="noreferrer">
                  GitHub →
                </a>
              </div>
            </div>

            <div className="ringwrap">
              <div
                className="ring"
                style={{
                  transform: `translateZ(-${radius}px) rotateY(${rotDeg}deg)`
                }}
              >
                {projects.map((p, i) => {
                  const isActive = i === curIndex;
                  return (
                    <div
                      key={p.id}
                      className={`slab ${isActive ? 'is-active' : 'off'}`}
                      style={{
                        transform: `rotateY(${i * step}deg) translateZ(${radius}px)`
                      }}
                      onClick={() => {
                        let diff = i - curIndex;
                        if (diff > N / 2) diff -= N;
                        if (diff < -N / 2) diff += N;
                        if (diff !== 0) rotateCarousel(diff);
                        else setActiveProjectModal(p);
                      }}
                    >
                      {/* Full-Box Fitted Media */}
                      <div className="slab-media">
                        <ProjectVisual
                          type={p.visual_type}
                          title={p.title}
                          imageUrl={p.image_url}
                        />
                      </div>

                      {/* Theme-Adaptive Gradient Scrim + Project Metadata */}
                      <div className="slab-overlay">
                        <small>{p.category}</small>
                        <h4>{p.title}</h4>
                        <div className="code">
                          {p.stack.join(' · ')}
                          <br />
                          {isActive ? 'click for architecture →' : 'select card →'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="ctrl">
                <button onClick={() => rotateCarousel(-1)} aria-label="Previous project">←</button>
                <button onClick={() => rotateCarousel(1)} aria-label="Next project">→</button>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Journey / Experience Section */}
        <section id="journey" className="sheet-section">
          <div className="eyebrow">Experience</div>
          <h2>My Tech Journey</h2>

          <div className="journey-total">
            <span className="journey-years">{JOURNEY.total}</span>
            <span className="journey-sub">{JOURNEY.subtitle}</span>
          </div>

          <div className="timeline">
            {JOURNEY.steps.map((step, idx) => (
              <div className="timeline-item" key={step.year}>
                <div className="timeline-marker">
                  <span className="timeline-dot" />
                  {idx < JOURNEY.steps.length - 1 && <span className="timeline-line" />}
                </div>
                <div className="timeline-body">
                  <div className="timeline-year">{step.year}</div>
                  <h3>{step.title}</h3>
                  <ul>
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials & Experience Section */}
        <section id="certificates" className="sheet-section">
          <div className="eyebrow">Experiences &amp; Journey</div>
          <h2>Verified Learning &amp; Milestones</h2>
          <p style={{ maxWidth: 720, color: 'var(--text-secondary)', marginTop: -8 }}>
            Each milestone below marks a stage of the journey — what was studied, what was built,
            and the engineering decisions that came out of it.
          </p>
          <div className="certs">
            {portfolio.certificates.map((c) => (
              <a key={c.id} className="cert" href={c.credential_url} target="_blank" rel="noreferrer">
                <small style={{ color: 'var(--accent)', fontWeight: 700, letterSpacing: '0.1em' }}>CERTIFIED</small>
                <h4 style={{ margin: '8px 0' }}>{c.title}</h4>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{c.issuer_year} →</span>
                {c.details && (
                  <p style={{ fontSize: 14, marginTop: 12, color: 'var(--text-secondary)' }}>
                    {c.details}
                  </p>
                )}
              </a>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="sheet-section">
          <div className="eyebrow">Get In Touch</div>
          <h2>Contact Me</h2>
          <div className="contact-card">
            <p>
              Interested in collaborating, hiring, or discussing a project? Send a message and I will get back to you.
            </p>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={contactForm.subject}
                onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                required
              />
              <textarea
                rows="5"
                name="message"
                placeholder="Your message"
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                required
              />
              <div className="btns">
                <button className="btn p" type="submit">Send Message</button>
              </div>
              {contactStatus && <p style={{ marginTop: 12 }}>{contactStatus}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="brand-badge">NM</span>
              <span>Nejat Mussa</span>
            </div>
            <p>
              Full-stack backend engineer and Software Engineer based in Addis Ababa, Ethiopia.
              I build accessible, encrypted web platforms, algorithmic Python systems,
              and responsive 3D interfaces — including Gasha, a survivor-centered GBV reporting platform.
            </p>
            <div className="social-icons footer-socials">
              <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.554V9h3.565v11.452z" />
                </svg>
              </a>
              <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <a href={SOCIAL_LINKS.email} aria-label="Email">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Navigate</h4>
            <button onClick={() => scrollToSection('profile')}>Profile</button>
            <button onClick={() => scrollToSection('skills')}>Skills</button>
            <button onClick={() => scrollToSection('projects')}>Projects</button>
            <button onClick={() => scrollToSection('journey')}>Journey</button>
            <button onClick={() => scrollToSection('certificates')}>Credentials</button>
            <button onClick={() => scrollToSection('contact')}>Contact</button>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <a href={SOCIAL_LINKS.email}>nejatmussa605@gmail.com</a>
            <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer">github.com/nejuwa</a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={SOCIAL_LINKS.telegram} target="_blank" rel="noreferrer">Telegram</a>
            <span className="footer-location">Addis Ababa, Ethiopia</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Nejat Mussa · All rights reserved</span>
          <span>All original software architectures, interface designs, and case studies are legally protected.</span>
          <span>Built with React, Three.js &amp; Node.js</span>
        </div>
      </footer>

      {/* Resume Modal */}
      {resumeOpen && (
        <div className="modal-backdrop" onClick={() => setResumeOpen(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow">Resume</div>
            <h2 style={{ margin: '8px 0 16px' }}>Nejat Mussa — Full-Stack &amp; 
              software Developer</h2>
            <p>
              Addis Ababa, Ethiopia · <a href="https://github.com/nejuwa" target="_blank" rel="noreferrer">github.com/nejuwa</a>
            </p>
            <p style={{ marginTop: 12 }}>
              Full-stack engineer focused on accessible, encrypted web platforms, algorithmic Python systems,
              and responsive 3D interfaces. Featured work includes Gasha (GBV reporting platform),
              bitwise XOR solvers, and this interactive portfolio.
            </p>
            <div className="tags" style={{ marginTop: 16 }}>
              <span>React</span>
              <span>Node.js</span>
              <span>PostgreSQL / Supabase</span>
              <span>Three.js</span>
              <span>Python</span>
            </div>
            <div className="btns" style={{ marginTop: 20 }}>
              <a
                className="btn p"
                href="https://docs.google.com/document/d/19JkfVvloviUVGVHvdVwoehuNu4v4UBbq3hYmMYhNKVs/export?format=pdf"
                target="_blank"
                rel="noreferrer"
              >
                Download Resume (PDF) →
              </a>
              <button className="btn" onClick={() => setResumeOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Project Architecture Details Modal */}
      {activeProjectModal && (
        <div className="modal-backdrop" onClick={() => setActiveProjectModal(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="eyebrow">{activeProjectModal.category}</div>
            <h2 style={{ margin: '8px 0 12px' }}>{activeProjectModal.title}</h2>
            <p>{activeProjectModal.summary}</p>
            <h3 style={{ margin: '20px 0 8px' }}>Architecture Notes</h3>
            <p>{activeProjectModal.architecture_notes}</p>
            <div className="tags" style={{ marginTop: 16 }}>
              {activeProjectModal.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <div className="btns" style={{ marginTop: 24 }}>
              <a className="btn p" href={activeProjectModal.github_url} target="_blank" rel="noreferrer">
                GitHub →
              </a>
              {activeProjectModal.live_url && (
                <a className="btn" href={activeProjectModal.live_url} target="_blank" rel="noreferrer">
                  Live Demo →
                </a>
              )}
              <button className="btn" onClick={() => setActiveProjectModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
    );
}