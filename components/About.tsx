import { Code2, Cpu, Zap, GitBranch } from "lucide-react";

const highlights = [
  {
    icon: Cpu,
    title: "Golang Backend",
    desc: "Expert in building high-performance backend services using Go — goroutines, channels, worker pools, and concurrency primitives for throughput-critical systems.",
  },
  {
    icon: GitBranch,
    title: "Microservices & Architecture",
    desc: "Designs clean, hexagonal architectures with decoupled services. Event-driven communication, well-defined service boundaries, and independent deployability.",
  },
  {
    icon: Zap,
    title: "Real-time Systems",
    desc: "Builds live data pipelines using WebSockets, Redis Pub/Sub, and background workers. Specializes in low-latency notification and tracking systems.",
  },
  {
    icon: Code2,
    title: "Full Stack Ownership",
    desc: "Delivers end-to-end features across Next.js frontends and Go backends — from API design and database optimization to responsive UI components.",
  },
];

export default function About() {
  return (
    <section id="about" style={{ padding: "100px 24px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
        {/* Left: Text */}
        <div>
          <div className="section-label" style={{ marginBottom: "16px" }}>About Me</div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700,
            lineHeight: 1.15, letterSpacing: "-0.02em",
            color: "#F1F5F9", marginBottom: "24px",
            fontFamily: "var(--font-sans), sans-serif",
          }}>
            Engineering systems that{" "}
            <span className="gradient-text">scale under pressure</span>
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <p style={{ fontSize: "15px", color: "#64748B", lineHeight: 1.75 }}>
              I&apos;m a Full Stack Software Engineer with deep expertise in Golang-based backend systems and modern
              React/Next.js frontend development. I thrive at the intersection of performance and reliability.
            </p>
            <p style={{ fontSize: "15px", color: "#64748B", lineHeight: 1.75 }}>
              My work spans designing concurrent data pipelines, event-driven microservices, and real-time
              communication systems — ensuring every layer from database to UI is production-grade.
            </p>
            <p style={{ fontSize: "15px", color: "#64748B", lineHeight: 1.75 }}>
              I hold a Bachelor of Engineering from Visvesvaraya Technological University (VTU), 2023, and I
              bring both academic rigor and hands-on experience building systems at scale.
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "32px", marginTop: "40px" }}>
            {[
              { value: "2+", label: "Years Experience" },
              { value: "2", label: "Major Projects" },
              { value: "Go + TS", label: "Primary Stack" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div style={{
                  fontSize: "26px", fontWeight: 700, color: "#3B82F6",
                  fontFamily: "var(--font-mono), monospace", lineHeight: 1,
                }}>{value}</div>
                <div style={{ fontSize: "12px", color: "#475569", marginTop: "4px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Highlight cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {highlights.map(({ icon: Icon, title, desc }, i) => (
            <div key={title} className="gradient-border card-hover" style={{
              padding: "24px 20px",
              animationDelay: `${i * 0.1}s`,
            }}>
              <div style={{
                width: "36px", height: "36px", borderRadius: "8px",
                background: "rgba(59,130,246,0.1)",
                border: "1px solid rgba(59,130,246,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "14px",
              }}>
                <Icon size={17} color="#3B82F6" />
              </div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#E2E8F0", marginBottom: "8px" }}>{title}</div>
              <div style={{ fontSize: "12px", color: "#475569", lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
