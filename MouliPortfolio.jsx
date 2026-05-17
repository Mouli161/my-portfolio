// ============================================================
// MOULI PORTFOLIO — Spatial Noir Cinematic Theme
// Stack: React + Tailwind (CDN) + Vanilla CSS animations
// Author: Generated for Tatiparuvu Mouli
// ============================================================

import { useState, useEffect, useRef } from "react";

// ─── CUSTOM HOOK: Intersection Observer for scroll reveals ───
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── REVEAL WRAPPER ────────────────────────────────────────
function Reveal({ children, delay = 0, direction = "up", className = "" }) {
  const [ref, inView] = useInView();
  const transforms = { up: "translateY(40px)", left: "translateX(-40px)", right: "translateX(40px)", none: "none" };
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : transforms[direction],
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── GRAIN OVERLAY ─────────────────────────────────────────
function GrainOverlay() {
  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 9999, pointerEvents: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
        opacity: 0.45,
      }}
    />
  );
}

// ─── NAV ───────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["About", "Skills", "Projects", "Contact"];
  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "1.25rem 2.5rem",
        background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.1)" : "none",
        transition: "all 0.4s ease",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <a href="#hero" style={{ textDecoration: "none" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#D4AF37", letterSpacing: "0.08em", fontWeight: 700 }}>
          TM<span style={{ color: "#888", fontWeight: 400 }}>™</span>
        </span>
      </a>

      {/* Desktop links */}
      <div style={{ display: "flex", gap: "2.5rem" }} className="desktop-nav">
        {links.map(l => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em",
              textTransform: "uppercase", color: "#999", textDecoration: "none",
              transition: "color 0.3s",
            }}
            onMouseEnter={e => (e.target.style.color = "#D4AF37")}
            onMouseLeave={e => (e.target.style.color = "#999")}
          >
            {l}
          </a>
        ))}
      </div>

      {/* Hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{ background: "none", border: "none", cursor: "pointer", display: "none", flexDirection: "column", gap: "5px", padding: "4px" }}
      >
        {[0, 1, 2].map(i => (
          <span key={i} style={{ display: "block", width: "22px", height: "1.5px", background: "#D4AF37", transition: "all 0.3s" }} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(8,8,8,0.97)", zIndex: 999,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "2.5rem",
        }}>
          <button onClick={() => setMenuOpen(false)} style={{ position: "absolute", top: "1.5rem", right: "2rem", background: "none", border: "none", color: "#D4AF37", fontSize: "1.5rem", cursor: "pointer" }}>✕</button>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#fff", textDecoration: "none", letterSpacing: "0.05em" }}>
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO ──────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "flex-end", padding: "0 2.5rem 4rem",
      position: "relative", overflow: "hidden",
      background: "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(212,175,55,0.06) 0%, transparent 60%), #080808",
    }}>
      {/* Decorative circle */}
      <div style={{
        position: "absolute", top: "12%", right: "8%", width: "420px", height: "420px",
        borderRadius: "50%", border: "1px solid rgba(212,175,55,0.12)",
        opacity: loaded ? 1 : 0, transition: "opacity 1.2s ease 0.5s",
      }} />
      <div style={{
        position: "absolute", top: "18%", right: "14%", width: "280px", height: "280px",
        borderRadius: "50%", border: "1px solid rgba(212,175,55,0.08)",
        opacity: loaded ? 1 : 0, transition: "opacity 1.2s ease 0.7s",
      }} />

      {/* Top label */}
      <div style={{
        position: "absolute", top: "6rem", left: "2.5rem",
        opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(-10px)",
        transition: "all 0.8s ease 0.3s",
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.25em", color: "#555", textTransform: "uppercase" }}>
          3D Artist & AR/VR Developer — Vizianagaram, India
        </span>
      </div>

      {/* Year tag */}
      <div style={{
        position: "absolute", top: "6rem", right: "2.5rem",
        opacity: loaded ? 1 : 0, transition: "opacity 0.8s ease 0.4s",
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#555" }}>
          © 2025–2026
        </span>
      </div>

      {/* Main heading */}
      <div style={{ maxWidth: "900px" }}>
        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(50px)",
          transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.2s",
        }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            Available for Opportunities
          </p>
        </div>
        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(60px)",
          transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.35s",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            lineHeight: 0.92, fontWeight: 900, color: "#F5F5F0",
            margin: 0, letterSpacing: "-0.02em",
          }}>
            TATIPARUVU<br />
            <span style={{ color: "#D4AF37", fontStyle: "italic" }}>MOULI</span>
          </h1>
        </div>
        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(40px)",
          transition: "all 1s cubic-bezier(0.16,1,0.3,1) 0.55s",
          marginTop: "2rem", display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap",
        }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#777", maxWidth: "440px", lineHeight: 1.7, margin: 0 }}>
            Bridging artistic creativity and technical precision — crafting immersive 3D worlds, AR/VR experiences, and real-time environments.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#projects"
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#080808", background: "#D4AF37",
                padding: "0.85rem 2rem", textDecoration: "none", fontWeight: 600,
                transition: "all 0.3s", display: "inline-block",
              }}
              onMouseEnter={e => { e.target.style.background = "#F5F5F0"; }}
              onMouseLeave={e => { e.target.style.background = "#D4AF37"; }}
            >
              View Work
            </a>
            <a href="#contact"
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#D4AF37", background: "transparent",
                padding: "0.85rem 2rem", textDecoration: "none", fontWeight: 600,
                border: "1px solid rgba(212,175,55,0.4)",
                transition: "all 0.3s", display: "inline-block",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "#D4AF37"; e.target.style.background = "rgba(212,175,55,0.05)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(212,175,55,0.4)"; e.target.style.background = "transparent"; }}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", right: "2.5rem",
        opacity: loaded ? 1 : 0, transition: "opacity 1s ease 1.2s",
        display: "flex", alignItems: "center", gap: "0.75rem",
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "#444", textTransform: "uppercase" }}>Scroll</span>
        <div style={{ width: "40px", height: "1px", background: "linear-gradient(to right, #444, #D4AF37)" }} />
      </div>
    </section>
  );
}

// ─── ABOUT ─────────────────────────────────────────────────
function About() {
  return (
    <section id="about" style={{ padding: "8rem 2.5rem", background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal direction="left">
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "1rem" }}>
            01 — About
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "start" }} className="about-grid">
          <Reveal delay={0.1}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "#F5F5F0", lineHeight: 1.1, margin: 0 }}>
              Creative engineer<br />
              <span style={{ fontStyle: "italic", color: "#D4AF37" }}>building worlds</span><br />
              in three dimensions.
            </h2>
          </Reveal>

          <Reveal delay={0.25}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#888", lineHeight: 1.9, marginBottom: "2rem" }}>
                I'm Mouli — a 3D Artist and AR/VR Developer currently pursuing B.Tech in Computer Science (AI & ML) with a specialization in AR/VR Applications at Centurion University, maintaining a CGPA of 8.01.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#888", lineHeight: 1.9, marginBottom: "2.5rem" }}>
                My work sits at the intersection of architectural fidelity and immersive technology — from photorealistic temple reconstructions to AR-powered cultural heritage platforms. I believe the best digital experiences feel physically real.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                {[
                  { label: "Specialization", value: "AR/VR Applications" },
                  { label: "CGPA", value: "8.01 / 10.0" },
                  { label: "Location", value: "Vizianagaram, AP" },
                  { label: "Status", value: "Open to Work" },
                ].map(item => (
                  <div key={item.label} style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1rem" }}>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#555", textTransform: "uppercase", margin: "0 0 0.3rem" }}>{item.label}</p>
                    <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "#D4AF37", margin: 0 }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ────────────────────────────────────────────────
const SKILLS = [
  { category: "3D & Real-Time Engines", items: ["Blender", "Unity", "Unreal Engine", "Blender Video Editor"] },
  { category: "AR/VR Development", items: ["Augmented Reality (AR)", "Virtual Reality (VR)", "Real-Time Visualization", "Immersive Environments"] },
  { category: "3D Pipeline", items: ["3D Modeling", "UV Unwrapping", "Texturing & Lighting", "Character Animation", "Rendering", "Video Editing"] },
  { category: "Programming", items: ["C", "Java", "HTML/CSS"] },
];

function Skills() {
  return (
    <section id="skills" style={{ padding: "8rem 2.5rem", background: "#0C0C0C" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "3rem" }}>
            02 — Skills & Expertise
          </p>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0" }}>
          {SKILLS.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 0.1} className="">
              <div style={{
                padding: "2.5rem 2rem", borderLeft: "1px solid rgba(255,255,255,0.06)",
                borderTop: gi < 2 ? "none" : "1px solid rgba(255,255,255,0.06)",
                position: "relative",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, width: "2px", height: "40px", background: "#D4AF37" }} />
                <h3 style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#D4AF37", marginBottom: "1.5rem", fontWeight: 600 }}>
                  {group.category}
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {group.items.map(skill => (
                    <span key={skill} style={{
                      fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#999",
                      padding: "0.35rem 0.75rem",
                      border: "1px solid rgba(255,255,255,0.08)",
                      transition: "all 0.3s", cursor: "default",
                      letterSpacing: "0.02em",
                    }}
                      onMouseEnter={e => { e.target.style.color = "#F5F5F0"; e.target.style.borderColor = "rgba(212,175,55,0.4)"; }}
                      onMouseLeave={e => { e.target.style.color = "#999"; e.target.style.borderColor = "rgba(255,255,255,0.08)"; }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ──────────────────────────────────────────────
const PROJECTS = [
  {
    index: "01",
    title: "Rama Narayanam Temple",
    subtitle: "3D Architectural Visualization",
    year: "2025 — Present",
    stack: ["Blender", "Unity", "PBR Rendering", "Real-Time Visualization"],
    problem: "Preserving and communicating the intricate architectural language of a sacred heritage site digitally — with photographic accuracy — for audiences who can't visit in person.",
    impact: "Produced a photorealistic interactive visualization enabling dynamic camera navigation. Serves as a reference-quality architectural asset for cultural documentation.",
    tags: ["Architecture", "Real-Time", "Heritage"],
    accent: "#D4AF37",
  },
  {
    index: "02",
    title: "AR/VR Cultural Heritage Platform",
    subtitle: "Immersive Heritage Experience",
    year: "2025 — Present",
    stack: ["Blender", "Unity", "AR/VR SDK", "3D Environments"],
    problem: "Historical landmarks are inaccessible to most people — geographically, physically, or due to preservation restrictions. Digital tourism lacks true immersion.",
    impact: "Built an end-to-end AR/VR application with augmented reality overlays, supporting educational outreach and expanding digital accessibility for cultural preservation.",
    tags: ["AR/VR", "Education", "Cultural"],
    accent: "#C0A020",
  },
  {
    index: "03",
    title: "Animated Short Film",
    subtitle: "Character-Driven 3D Animation",
    year: "2025 — Present",
    stack: ["Blender", "Unreal Engine", "Rigging", "Blender Video Editor"],
    problem: "Translating a narrative concept into a fully animated, post-produced short film — from character modeling and rigging through to cinematic delivery.",
    impact: "Delivered a complete animation pipeline: 3D modeling, keyframe animation, visual effects, transitions, and audio integration — demonstrating full creative production capability.",
    tags: ["Animation", "VFX", "Storytelling"],
    accent: "#A08020",
  },
];

function ProjectCard({ project, index: idx }) {
  const [hovered, setHovered] = useState(false);
  return (
    <Reveal delay={idx * 0.15} direction="up">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered ? "rgba(212,175,55,0.04)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${hovered ? "rgba(212,175,55,0.25)" : "rgba(255,255,255,0.07)"}`,
          padding: "2.5rem",
          transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
          transform: hovered ? "translateY(-4px)" : "none",
          cursor: "default",
          position: "relative", overflow: "hidden",
        }}
      >
        {/* Top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem" }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", color: "rgba(212,175,55,0.15)", fontWeight: 900, lineHeight: 1 }}>
            {project.index}
          </span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#555", textTransform: "uppercase" }}>
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", color: "#F5F5F0", margin: "0 0 0.4rem", lineHeight: 1.2 }}>
          {project.title}
        </h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#D4AF37", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
          {project.subtitle}
        </p>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.07)", marginBottom: "1.5rem" }} />

        {/* Problem & Impact */}
        <div style={{ marginBottom: "1.5rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", color: "#555", textTransform: "uppercase", marginBottom: "0.5rem" }}>Problem</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "#888", lineHeight: 1.75 }}>{project.problem}</p>
        </div>
        <div style={{ marginBottom: "2rem" }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.15em", color: "#555", textTransform: "uppercase", marginBottom: "0.5rem" }}>Impact</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "#888", lineHeight: 1.75 }}>{project.impact}</p>
        </div>

        {/* Stack tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
          {project.stack.map(s => (
            <span key={s} style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "#D4AF37",
              border: "1px solid rgba(212,175,55,0.2)", padding: "0.25rem 0.6rem", letterSpacing: "0.08em",
            }}>{s}</span>
          ))}
        </div>

        {/* Category tags */}
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {project.tags.map(t => (
            <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", color: "#444", letterSpacing: "0.15em", textTransform: "uppercase" }}>
              [{t}]
            </span>
          ))}
        </div>

        {/* Hover accent bar */}
        <div style={{
          position: "absolute", bottom: 0, left: 0,
          width: hovered ? "100%" : "0%", height: "2px",
          background: "#D4AF37", transition: "width 0.5s cubic-bezier(0.16,1,0.3,1)",
        }} />
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section id="projects" style={{ padding: "8rem 2.5rem", background: "#080808", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1rem" }}>
          <Reveal>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "0.75rem" }}>03 — Featured Projects</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F5F5F0", margin: 0 }}>
                Selected Work
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#555", maxWidth: "300px", lineHeight: 1.7 }}>
              Each project represents a complete production pipeline — from concept through delivery.
            </p>
          </Reveal>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem" }}>
          {PROJECTS.map((p, i) => <ProjectCard key={p.index} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

// ─── EDUCATION ─────────────────────────────────────────────
const EDU = [
  { degree: "B.Tech in CSE — AI/ML, AR/VR Specialization", school: "Centurion University of Technology and Management", year: "2023 — Present", score: "CGPA: 8.01 / 10.0" },
  { degree: "Board of Intermediate Education", school: "Sri Chaitanya College of Education, Andhra Pradesh", year: "2021 — 2023", score: "756 / 1000" },
  { degree: "Secondary Education (SSC)", school: "The Narayana Group, Andhra Pradesh", year: "2019 — 2021", score: "307 / 500" },
];

function Education() {
  return (
    <section style={{ padding: "8rem 2.5rem", background: "#0C0C0C" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "3rem" }}>
            04 — Education
          </p>
        </Reveal>
        <div>
          {EDU.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <div style={{
                display: "grid", gridTemplateColumns: "1fr auto",
                padding: "2rem 0", borderBottom: "1px solid rgba(255,255,255,0.06)",
                gap: "2rem", alignItems: "start",
              }}>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#F5F5F0", margin: "0 0 0.4rem" }}>{e.degree}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#666", margin: 0 }}>{e.school}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#555", margin: "0 0 0.3rem", letterSpacing: "0.05em" }}>{e.year}</p>
                  <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", color: "#D4AF37", margin: 0 }}>{e.score}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ───────────────────────────────────────────────
function Contact() {
  return (
    <section id="contact" style={{
      padding: "10rem 2.5rem", background: "#080808",
      borderTop: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#D4AF37", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            05 — Contact
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#F5F5F0", margin: "0 0 1.5rem", lineHeight: 1.05 }}>
            Let's build<br />
            <span style={{ fontStyle: "italic", color: "#D4AF37" }}>something real.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", color: "#666", lineHeight: 1.8, marginBottom: "3rem" }}>
            Whether you need a 3D artist, an AR/VR developer, or a creative-technical collaborator — I'm ready.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:moulitatiparuvu.25@gmail.com"
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#080808", background: "#D4AF37",
                padding: "1rem 2.5rem", textDecoration: "none", fontWeight: 700,
                transition: "all 0.3s",
              }}
              onMouseEnter={e => { e.target.style.background = "#F5F5F0"; }}
              onMouseLeave={e => { e.target.style.background = "#D4AF37"; }}
            >
              Send Email
            </a>
            <a href="tel:+917995128705"
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", letterSpacing: "0.2em",
                textTransform: "uppercase", color: "#D4AF37", background: "transparent",
                padding: "1rem 2.5rem", textDecoration: "none", fontWeight: 700,
                border: "1px solid rgba(212,175,55,0.35)",
                transition: "all 0.3s",
              }}
              onMouseEnter={e => { e.target.style.background = "rgba(212,175,55,0.05)"; e.target.style.borderColor = "#D4AF37"; }}
              onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(212,175,55,0.35)"; }}
            >
              +91 7995128705
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div style={{ marginTop: "3rem" }}>
            <a href="https://linkedin.com/in/tatiparuvu-mouli" target="_blank" rel="noreferrer"
              style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em",
                color: "#555", textDecoration: "none", textTransform: "uppercase",
                transition: "color 0.3s",
              }}
              onMouseEnter={e => (e.target.style.color = "#D4AF37")}
              onMouseLeave={e => (e.target.style.color = "#555")}
            >
              linkedin.com/in/tatiparuvu-mouli ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FOOTER ────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      padding: "2rem 2.5rem", background: "#080808",
      borderTop: "1px solid rgba(255,255,255,0.06)",
      display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem",
    }}>
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.9rem", color: "#D4AF37", letterSpacing: "0.08em" }}>TM™</span>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", color: "#444", textTransform: "uppercase" }}>
        Tatiparuvu Mouli — 3D Artist & AR/VR Developer — © 2025
      </span>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", color: "#333" }}>
        Vizianagaram, India
      </span>
    </footer>
  );
}

// ─── STYLE TAG (responsive overrides) ─────────────────────
function StyleBlock() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=DM+Sans:wght@300;400;500;600&display=swap');
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
      body { background: #080808; color: #F5F5F0; -webkit-font-smoothing: antialiased; }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #080808; }
      ::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 2px; }
      
      @media (max-width: 768px) {
        .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        .desktop-nav { display: none !important; }
        .mobile-menu-btn { display: flex !important; }
      }
      @media (min-width: 769px) {
        .mobile-menu-btn { display: none !important; }
      }
    `}</style>
  );
}

// ─── ROOT ──────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <StyleBlock />
      <GrainOverlay />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
