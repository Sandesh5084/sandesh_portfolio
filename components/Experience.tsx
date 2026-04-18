import { Briefcase, MapPin, Calendar } from "lucide-react";

const experience = {
  company: "Totient Business Solutions",
  role: "Software Engineer (Full Stack)",
  period: "2023 — Present",
  location: "India",
  summary:
    "Building and scaling backend systems for a multi-channel marketing platform (cXpify), contributing to microservice architecture, data pipelines, real-time systems, and full-stack feature delivery.",
  highlights: [
    {
      category: "Backend Engineering",
      items: [
        "Designed concurrent data import pipelines using goroutine worker pools and channels for high-throughput CSV processing",
        "Built event tracking system capturing user interactions (clicks, opens, views) across campaign channels",
        "Developed real-time notification service using Redis Pub/Sub for live campaign and import status updates",
        "Implemented context-based request handling, structured logging with Zap, and robust error management",
      ],
    },
    {
      category: "Performance & Scalability",
      items: [
        "Optimized PostgreSQL queries using search vectors, indexing strategies, and pagination for large datasets",
        "Reduced API latency through batch insert patterns and efficient data retrieval pipelines",
        "Applied concurrency-safe patterns (goroutines, mutexes, context propagation) across high-load services",
      ],
    },
    {
      category: "Full Stack & Frontend",
      items: [
        "Delivered end-to-end features: audience management, campaign builders, and analytics dashboards",
        "Implemented multi-step workflows with validation, preview, and bulk operations in Next.js/React",
        "Built reusable UI components for real-time notifications and content lifecycle management",
      ],
    },
    {
      category: "DevOps & Architecture",
      items: [
        "Containerized services with Docker and Docker Compose; managed CI/CD pipelines with GitHub Actions",
        "Applied clean/hexagonal architecture principles ensuring testability and service isolation",
        "Managed database schema evolution using Flyway and golang-migrate",
      ],
    },
  ],
};

export default function Experience() {
  return (
    <section id="experience" style={{
      padding: "100px 24px",
      background: "rgba(15, 22, 41, 0.4)",
      borderTop: "1px solid rgba(30, 41, 59, 0.4)",
      borderBottom: "1px solid rgba(30, 41, 59, 0.4)",
    }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <div className="section-label" style={{ marginBottom: "12px" }}>Work Experience</div>
          <h2 style={{
            fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#F1F5F9",
            fontFamily: "var(--font-sans), sans-serif",
          }}>
            Where I&apos;ve <span className="gradient-text">contributed</span>
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: "24px", top: "0", bottom: "0",
            width: "1px", background: "linear-gradient(to bottom, #3B82F6, rgba(59,130,246,0.1))",
          }} />

          <div style={{ paddingLeft: "64px" }}>
            {/* Company header */}
            <div style={{ display: "flex", alignItems: "flex-start", gap: "0", marginBottom: "32px" }}>
              {/* Dot */}
              <div style={{
                position: "absolute", left: "17px",
                width: "14px", height: "14px", borderRadius: "50%",
                background: "#3B82F6",
                border: "2px solid #0B0F19",
                boxShadow: "0 0 12px rgba(59,130,246,0.5)",
              }} />

              <div style={{ flex: 1 }}>
                <div style={{
                  background: "#111827",
                  border: "1px solid rgba(30, 41, 59, 0.8)",
                  borderRadius: "14px",
                  padding: "32px 36px",
                }}>
                  {/* Header row */}
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", marginBottom: "24px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "8px",
                          background: "rgba(59,130,246,0.1)",
                          border: "1px solid rgba(59,130,246,0.2)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <Briefcase size={16} color="#3B82F6" />
                        </div>
                        <div>
                          <div style={{ fontSize: "18px", fontWeight: 700, color: "#F1F5F9", fontFamily: "var(--font-sans), sans-serif" }}>
                            {experience.company}
                          </div>
                          <div style={{ fontSize: "13px", color: "#3B82F6", fontWeight: 500, fontFamily: "var(--font-mono), monospace" }}>
                            {experience.role}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", alignItems: "flex-end" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <Calendar size={13} color="#475569" />
                        <span style={{ fontSize: "12px", color: "#475569", fontFamily: "var(--font-mono), monospace" }}>
                          {experience.period}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <MapPin size={13} color="#475569" />
                        <span style={{ fontSize: "12px", color: "#475569" }}>{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary */}
                  <p style={{ fontSize: "14px", color: "#64748B", lineHeight: 1.7, marginBottom: "32px", padding: "16px 20px", background: "rgba(11,15,25,0.5)", borderRadius: "8px", borderLeft: "2px solid rgba(59,130,246,0.4)" }}>
                    {experience.summary}
                  </p>

                  {/* Highlights grid */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                    {experience.highlights.map(({ category, items }) => (
                      <div key={category}>
                        <div style={{
                          fontSize: "11px", fontWeight: 600, color: "#3B82F6",
                          fontFamily: "var(--font-mono), monospace",
                          letterSpacing: "0.08em", marginBottom: "14px",
                        }}>
                          // {category.toUpperCase()}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                          {items.map((item, i) => (
                            <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                              <div style={{
                                width: "4px", height: "4px", borderRadius: "50%",
                                background: "rgba(59,130,246,0.5)", marginTop: "7px", flexShrink: 0,
                              }} />
                              <span style={{ fontSize: "12.5px", color: "#64748B", lineHeight: 1.65 }}>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div style={{ paddingLeft: "64px", position: "relative", marginTop: "16px" }}>
          <div style={{
            position: "absolute", left: "17px",
            width: "14px", height: "14px", borderRadius: "50%",
            background: "#06B6D4", border: "2px solid #0B0F19",
            boxShadow: "0 0 12px rgba(6,182,212,0.4)",
          }} />
          <div style={{
            background: "#111827",
            border: "1px solid rgba(30, 41, 59, 0.8)",
            borderRadius: "12px", padding: "24px 28px",
            display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px",
            alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "#E2E8F0", marginBottom: "4px" }}>
                Bachelor of Engineering (BE)
              </div>
              <div style={{ fontSize: "13px", color: "#475569" }}>
                Visvesvaraya Technological University (VTU)
              </div>
            </div>
            <span style={{
              fontSize: "12px", fontFamily: "var(--font-mono), monospace",
              color: "#06B6D4", background: "rgba(6,182,212,0.08)",
              border: "1px solid rgba(6,182,212,0.2)",
              padding: "4px 12px", borderRadius: "100px",
            }}>
              2023
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience .highlights-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
