"use client";
import { Server, Database, Layers, Monitor, Package } from "lucide-react";

const skillGroups = [
  {
    label: "Backend",
    icon: Server,
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.2)",
    skills: [
      { name: "Golang", level: 92, detail: "Goroutines, Channels, Worker Pools, Mutex, Context" },
      { name: "REST API Design", level: 88, detail: "Middleware, Validation, Service Design" },
      { name: "WebSockets", level: 82, detail: "Real-time bidirectional communication" },
      { name: "Background Workers", level: 85, detail: "Async processing, Internal Queues" },
    ],
  },
  {
    label: "Database",
    icon: Database,
    color: "#06B6D4",
    bg: "rgba(6,182,212,0.08)",
    border: "rgba(6,182,212,0.2)",
    skills: [
      { name: "PostgreSQL", level: 87, detail: "Indexing, Transactions, Search Vectors, Migrations" },
      { name: "Redis", level: 85, detail: "Caching, Pub/Sub, Real-time Events" },
    ],
  },
  {
    label: "Architecture",
    icon: Layers,
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.2)",
    skills: [
      { name: "Microservices", level: 84, detail: "Decoupled services, Independent deployability" },
      { name: "Event-driven Design", level: 86, detail: "Pub/Sub patterns, Async communication" },
      { name: "Clean / Hexagonal Arch", level: 82, detail: "Domain isolation, Testability" },
    ],
  },
  {
    label: "Frontend",
    icon: Monitor,
    color: "#10B981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.2)",
    skills: [
      { name: "Next.js", level: 80, detail: "App Router, Layouts, Client Components" },
      { name: "React", level: 82, detail: "Hooks, Component Design, Context API" },
      { name: "Material UI", level: 75, detail: "Reusable component systems" },
    ],
  },
  {
    label: "DevOps & Tools",
    icon: Package,
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
    skills: [
      { name: "Docker", level: 82, detail: "Containerization, Docker Compose, Graceful Shutdown" },
      { name: "GitHub Actions", level: 76, detail: "CI/CD pipelines, Automated workflows" },
      { name: "Git", level: 88, detail: "Branching strategies, PR workflows" },
      { name: "Zap Logger", level: 80, detail: "Structured logging, Observability" },
    ],
  },
];

function SkillBar({ level, color }: { level: number; color: string }) {
  return (
    <div style={{
      height: "3px", background: "rgba(255,255,255,0.06)",
      borderRadius: "2px", overflow: "hidden",
    }}>
      <div style={{
        height: "100%", width: `${level}%`,
        background: color,
        borderRadius: "2px",
        transition: "width 1s ease",
      }} />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{
      padding: "100px 24px",
      background: "rgba(15, 22, 41, 0.4)",
      borderTop: "1px solid rgba(30, 41, 59, 0.4)",
      borderBottom: "1px solid rgba(30, 41, 59, 0.4)",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="section-label" style={{ marginBottom: "12px" }}>Technical Skills</div>
          <h2 style={{
            fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#F1F5F9",
            fontFamily: "var(--font-sans), sans-serif",
          }}>
            Built for <span className="gradient-text">production</span>
          </h2>
          <p style={{ fontSize: "15px", color: "#475569", marginTop: "12px", maxWidth: "480px", margin: "12px auto 0" }}>
            A curated stack refined through real-world backend engineering challenges
          </p>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}>
          {skillGroups.map(({ label, icon: Icon, color, bg, border, skills }) => (
            <div key={label} style={{
              background: "#111827",
              border: "1px solid rgba(30, 41, 59, 0.6)",
              borderRadius: "12px",
              padding: "28px 24px",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = border;
                e.currentTarget.style.background = "rgba(17, 24, 39, 0.9)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(30, 41, 59, 0.6)";
                e.currentTarget.style.background = "#111827";
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
                <div style={{
                  width: "34px", height: "34px", borderRadius: "8px",
                  background: bg, border: `1px solid ${border}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={16} color={color} />
                </div>
                <span style={{ fontSize: "13px", fontWeight: 600, color: "#E2E8F0", fontFamily: "var(--font-mono), monospace" }}>
                  {label}
                </span>
              </div>

              {/* Skills */}
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {skills.map(({ name, level, detail }) => (
                  <div key={name}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "8px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 500, color: "#CBD5E1" }}>{name}</span>
                      <span style={{ fontSize: "11px", color: color, fontFamily: "var(--font-mono), monospace" }}>{level}%</span>
                    </div>
                    <SkillBar level={level} color={color} />
                    <div style={{ fontSize: "11px", color: "#374151", marginTop: "5px" }}>{detail}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech tag cloud */}
        <div style={{ marginTop: "56px", textAlign: "center" }}>
          <div style={{ fontSize: "12px", color: "#374151", fontFamily: "var(--font-mono), monospace", marginBottom: "20px" }}>
            // also worked with
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center" }}>
            {["golang-migrate", "Flyway", "Axios", "Context API", "Zap", "Docker Compose", "GitHub Actions", "pgx", "go-redis", "gorilla/websocket"].map(tag => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
