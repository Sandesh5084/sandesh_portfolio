"use client";
import { Mail, ExternalLink, GitFork, ArrowRight, MessageSquare } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "sandeshchougale93@gmail.com",
    href: "mailto:sandeshchougale93@gmail.com",
    description: "Preferred for project inquiries",
    accent: "#3B82F6",
  },
  {
    icon: ExternalLink,
    label: "LinkedIn",
    value: "sandesh-v-chougale",
    href: "https://www.linkedin.com/in/sandesh-v-chougale-b7490a219",
    description: "Connect professionally",
    accent: "#06B6D4",
  },
  {
    icon: GitFork,
    label: "GitHub",
    value: "github.com/sandesh-vc",
    href: "https://github.com",
    description: "See my code in action",
    accent: "#8B5CF6",
  },
];

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div className="section-label" style={{ marginBottom: "12px" }}>Get In Touch</div>
          <h2 style={{
            fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700,
            letterSpacing: "-0.02em", color: "#F1F5F9",
            fontFamily: "var(--font-sans), sans-serif",
            marginBottom: "20px",
          }}>
            Let&apos;s build something{" "}
            <span className="gradient-text">together</span>
          </h2>
          <p style={{ fontSize: "16px", color: "#475569", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            I&apos;m open to backend engineering roles, full-stack positions, and interesting projects
            that push the boundaries of what Go and distributed systems can do.
          </p>
        </div>

        {/* Main CTA */}
        <div style={{
          background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(6,182,212,0.05))",
          border: "1px solid rgba(59,130,246,0.2)",
          borderRadius: "20px",
          padding: "56px 48px",
          textAlign: "center",
          marginBottom: "48px",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* BG decoration */}
          <div style={{
            position: "absolute", top: "-60px", right: "-60px",
            width: "200px", height: "200px", borderRadius: "50%",
            background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{
            width: "56px", height: "56px", borderRadius: "14px",
            background: "rgba(59,130,246,0.1)",
            border: "1px solid rgba(59,130,246,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 24px",
          }}>
            <MessageSquare size={24} color="#3B82F6" />
          </div>

          <h3 style={{
            fontSize: "22px", fontWeight: 700, color: "#F1F5F9",
            marginBottom: "12px", fontFamily: "var(--font-sans), sans-serif",
          }}>
            Currently available for hire
          </h3>
          <p style={{ fontSize: "14px", color: "#475569", marginBottom: "32px", lineHeight: 1.7 }}>
            Whether it&apos;s a full-time role, contract work, or an exciting technical challenge —
            I&apos;d love to hear from you.
          </p>

          <a href="mailto:sandeshchougale93@gmail.com" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "14px 32px", borderRadius: "10px",
            background: "linear-gradient(135deg, #3B82F6, #2563EB)",
            color: "white", textDecoration: "none",
            fontSize: "14px", fontWeight: 600,
            fontFamily: "var(--font-mono), monospace",
            transition: "all 0.2s",
            boxShadow: "0 4px 20px rgba(59,130,246,0.25)",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 30px rgba(59,130,246,0.35)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(59,130,246,0.25)";
            }}
          >
            Say Hello <ArrowRight size={15} />
          </a>
        </div>

        {/* Contact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          {contactLinks.map(({ icon: Icon, label, value, href, description, accent }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{
              background: "#111827",
              border: "1px solid rgba(30, 41, 59, 0.6)",
              borderRadius: "12px",
              padding: "24px 20px",
              textDecoration: "none",
              display: "block",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${accent}40`;
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3)`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "rgba(30, 41, 59, 0.6)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{
                width: "36px", height: "36px", borderRadius: "8px",
                background: `${accent}14`,
                border: `1px solid ${accent}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: "16px",
              }}>
                <Icon size={17} color={accent} />
              </div>
              <div style={{ fontSize: "12px", color: "#475569", marginBottom: "4px" }}>{description}</div>
              <div style={{ fontSize: "13px", fontWeight: 600, color: "#CBD5E1", fontFamily: "var(--font-mono), monospace", wordBreak: "break-all" }}>
                {label}
              </div>
            </a>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #contact .contact-grid { grid-template-columns: 1fr !important; }
          #contact .cta-box { padding: 36px 24px !important; }
        }
      `}</style>
    </section>
  );
}
