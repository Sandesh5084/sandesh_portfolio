"use client";
import { ExternalLink, GitFork, Zap, Users, Activity, ArrowRight } from "lucide-react";

const projects = [
  {
    num: "01",
    title: "cXpify",
    subtitle: "AI-Powered Multi-Channel Marketing Platform",
    description:
      "Platform enabling businesses to manage campaigns across Email, SMS, WhatsApp, RCS, and Web with personalized user engagement and real-time analytics.",
    problem:
      "Marketing teams needed to handle large-scale audience imports, track user engagement across channels, and receive live status updates — all at high throughput with minimal latency.",
    solution:
      "Built a concurrent CSV import pipeline using goroutine worker pools, an event tracking system for user interactions, and a real-time notification service using Redis Pub/Sub for live campaign status updates.",
    tech: ["Golang", "PostgreSQL", "Redis Pub/Sub", "Worker Pools", "Next.js", "REST APIs", "Goroutines", "Channels"],
    achievements: [
      "Concurrent CSV ingestion with goroutine worker pools — handles large files without blocking",
      "Event tracking system capturing clicks, opens, views for campaign analytics",
      "Real-time import/campaign status updates via Redis Pub/Sub and REST",
      "PostgreSQL performance tuned with search vectors, indexing, and pagination strategies",
      "Multi-step campaign & template builder with content personalization on the frontend",
    ],
    accent: "#3B82F6",
    icon: Users,
    featured: true,
  },
  {
    num: "02",
    title: "Live Order Tracking System",
    subtitle: "Real-time Order Lifecycle Microservices System",
    description:
      "Microservices-based system providing live order tracking using Go, Redis Pub/Sub, WebSockets, and PostgreSQL — with clean hexagonal architecture throughout.",
    problem:
      "Needed a scalable, decoupled architecture for order state management that could push live updates to clients without polling, while maintaining strong service isolation.",
    solution:
      "Designed an event-driven system where order state transitions emit Redis events consumed by a notification service that broadcasts updates to clients via WebSockets — all containerized with Docker.",
    tech: ["Golang", "WebSockets", "Redis Pub/Sub", "PostgreSQL", "Docker", "Microservices", "golang-migrate", "Clean Architecture"],
    achievements: [
      "Real-time order updates via WebSockets triggered by Redis Pub/Sub events",
      "Decoupled microservices with event-driven inter-service communication",
      "Order lifecycle state machine with clean, hexagonal architecture",
      "Goroutine-safe concurrency with mutex and context-based patterns",
      "Full containerization with Docker Compose, graceful shutdown, and structured logging",
    ],
    accent: "#06B6D4",
    icon: Activity,
    featured: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div className="section-label" style={{ marginBottom: "12px" }}>Featured Projects</div>
          <h2 style={{
            fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#F1F5F9",
            fontFamily: "var(--font-sans), sans-serif",
          }}>
            Systems built to <span className="gradient-text">perform</span>
          </h2>
          <p style={{ fontSize: "15px", color: "#475569", marginTop: "12px" }}>
            Real-world projects tackling concurrency, event-driven design, and real-time systems
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {projects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <div key={project.num} style={{
                background: "#0F1629",
                border: "1px solid rgba(30, 41, 59, 0.6)",
                borderRadius: "16px",
                overflow: "hidden",
                transition: "all 0.3s ease",
                borderLeft: `3px solid ${project.accent}`,
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${project.accent}`;
                  e.currentTarget.style.boxShadow = `0 20px 60px rgba(0,0,0,0.4), -3px 0 0 ${project.accent}`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = `rgba(30, 41, 59, 0.6)`;
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderLeft = `3px solid ${project.accent}`;
                }}
              >
                <div style={{ padding: "40px 48px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "24px", alignItems: "start" }}>
                    {/* Left content */}
                    <div>
                      {/* Header */}
                      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                        <span style={{
                          fontFamily: "var(--font-mono), monospace",
                          fontSize: "12px", color: project.accent, fontWeight: 600,
                        }}>
                          {project.num}
                        </span>
                        <div style={{
                          width: "28px", height: "28px", borderRadius: "6px",
                          background: `rgba(${project.accent === "#3B82F6" ? "59,130,246" : "6,182,212"}, 0.1)`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <Icon size={14} color={project.accent} />
                        </div>
                        {project.featured && (
                          <span style={{
                            fontSize: "10px", fontWeight: 600, color: project.accent,
                            background: `rgba(${project.accent === "#3B82F6" ? "59,130,246" : "6,182,212"}, 0.1)`,
                            border: `1px solid rgba(${project.accent === "#3B82F6" ? "59,130,246" : "6,182,212"}, 0.2)`,
                            padding: "2px 8px", borderRadius: "100px",
                            fontFamily: "var(--font-mono), monospace",
                          }}>
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 style={{
                        fontSize: "24px", fontWeight: 700, color: "#F1F5F9",
                        marginBottom: "4px", letterSpacing: "-0.02em",
                        fontFamily: "var(--font-sans), sans-serif",
                      }}>
                        {project.title}
                      </h3>
                      <div style={{ fontSize: "13px", color: "#475569", marginBottom: "20px" }}>
                        {project.subtitle}
                      </div>

                      <p style={{ fontSize: "14px", color: "#64748B", lineHeight: 1.7, marginBottom: "28px", maxWidth: "700px" }}>
                        {project.description}
                      </p>

                      {/* Problem/Solution */}
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "28px" }}>
                        {[
                          { label: "Problem", text: project.problem },
                          { label: "Solution", text: project.solution },
                        ].map(({ label, text }) => (
                          <div key={label} style={{
                            background: "rgba(11, 15, 25, 0.6)",
                            border: "1px solid rgba(30, 41, 59, 0.5)",
                            borderRadius: "10px", padding: "18px 20px",
                          }}>
                            <div style={{
                              fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em",
                              color: project.accent, marginBottom: "8px",
                              fontFamily: "var(--font-mono), monospace",
                            }}>
                              // {label.toUpperCase()}
                            </div>
                            <p style={{ fontSize: "13px", color: "#64748B", lineHeight: 1.65 }}>{text}</p>
                          </div>
                        ))}
                      </div>

                      {/* Tech stack */}
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
                        {project.tech.map(t => (
                          <span key={t} className="tech-tag" style={{
                            color: project.accent === "#3B82F6" ? "#60A5FA" : "#22D3EE",
                            borderColor: `rgba(${project.accent === "#3B82F6" ? "59,130,246" : "6,182,212"}, 0.2)`,
                            background: `rgba(${project.accent === "#3B82F6" ? "59,130,246" : "6,182,212"}, 0.07)`,
                          }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div style={{
                    background: "rgba(11, 15, 25, 0.5)",
                    border: "1px solid rgba(30, 41, 59, 0.4)",
                    borderRadius: "10px", padding: "20px 24px",
                  }}>
                    <div style={{
                      fontSize: "11px", fontWeight: 600, color: "#475569",
                      fontFamily: "var(--font-mono), monospace",
                      letterSpacing: "0.1em", marginBottom: "16px",
                    }}>
                      KEY ACHIEVEMENTS
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {project.achievements.map((ach, i) => (
                        <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                          <div style={{
                            width: "5px", height: "5px", borderRadius: "50%",
                            background: project.accent, marginTop: "6px", flexShrink: 0,
                          }} />
                          <span style={{ fontSize: "13px", color: "#64748B", lineHeight: 1.6 }}>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects .project-grid { grid-template-columns: 1fr !important; }
          #projects .ps-grid { grid-template-columns: 1fr !important; }
          #projects > div > div > div > div { padding: 24px !important; }
        }
      `}</style>
    </section>
  );
}
