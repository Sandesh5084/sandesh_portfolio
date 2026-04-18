"use client";
import { useEffect, useState } from "react";
import { ArrowRight, GitFork, ExternalLink, Mail, ChevronDown } from "lucide-react";

const roles = [
  "Full Stack Software Engineer",
  "Golang Backend Specialist",
  "Microservices Architect",
  "Real-time Systems Builder",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    if (typing) {
      if (displayed.length < currentRole.length) {
        const t = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 2200);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
      className="grid-bg"
    >
      {/* Background glow blobs */}
      <div style={{
        position: "absolute", top: "15%", left: "10%",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: "20%", right: "5%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "900px", width: "100%", textAlign: "center", position: "relative" }}>
        {/* Status badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "6px 14px", borderRadius: "100px",
          background: "rgba(16, 185, 129, 0.08)",
          border: "1px solid rgba(16, 185, 129, 0.2)",
          marginBottom: "32px",
        }}>
          <div className="status-dot" />
          <span style={{ fontSize: "12px", color: "#10B981", fontFamily: "var(--font-mono), monospace", fontWeight: 500 }}>
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1 style={{
          fontSize: "clamp(42px, 7vw, 80px)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          marginBottom: "16px",
          color: "#F1F5F9",
          fontFamily: "var(--font-sans), sans-serif",
        }}>
          Sandesh <span className="gradient-text">V C</span>
        </h1>

        {/* Typewriter role */}
        <div style={{
          height: "40px", display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: "24px",
        }}>
          <span style={{
            fontSize: "clamp(16px, 2.5vw, 22px)",
            fontFamily: "var(--font-mono), monospace",
            color: "#3B82F6", fontWeight: 500,
          }}>
            {displayed}
            <span className="cursor-blink" style={{ color: "#06B6D4", marginLeft: "2px" }}>|</span>
          </span>
        </div>

        {/* Tagline */}
        <p style={{
          fontSize: "clamp(15px, 2vw, 18px)",
          color: "#64748B",
          maxWidth: "600px",
          margin: "0 auto 48px",
          lineHeight: 1.7,
          fontWeight: 400,
        }}>
          Building scalable backend systems with Go and modern web applications.
          Specialized in microservices, real-time systems, and event-driven architectures.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap", marginBottom: "64px" }}>
          <a href="#projects" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "13px 28px", borderRadius: "8px",
            background: "linear-gradient(135deg, #3B82F6, #2563EB)",
            color: "white", textDecoration: "none",
            fontSize: "14px", fontWeight: 600,
            fontFamily: "var(--font-mono), monospace",
            transition: "all 0.2s",
            boxShadow: "0 4px 20px rgba(59,130,246,0.3)",
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = "translateY(-2px)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "translateY(0)")}
          >
            View Projects <ArrowRight size={15} />
          </a>
          <a href="#contact" style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "13px 28px", borderRadius: "8px",
            background: "transparent",
            color: "#94A3B8", textDecoration: "none",
            fontSize: "14px", fontWeight: 600,
            fontFamily: "var(--font-mono), monospace",
            border: "1px solid rgba(30, 41, 59, 0.8)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#F1F5F9";
              e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
              e.currentTarget.style.background = "rgba(59,130,246,0.05)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "#94A3B8";
              e.currentTarget.style.borderColor = "rgba(30,41,59,0.8)";
              e.currentTarget.style.background = "transparent";
            }}
          >
            Contact Me
          </a>
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginBottom: "80px" }}>
          {[
            { icon: GitFork, href: "https://github.com/sandesh-vc", label: "GitHub" },
            { icon: ExternalLink, href: "https://www.linkedin.com/in/sandesh-v-chougale-b7490a219", label: "LinkedIn" },
            { icon: Mail, href: "mailto:sandeshchougale93@gmail.com", label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: "40px", height: "40px", borderRadius: "8px",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(15, 22, 41, 0.6)",
                border: "1px solid rgba(30, 41, 59, 0.8)",
                color: "#475569", textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = "#3B82F6";
                e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
                e.currentTarget.style.background = "rgba(59,130,246,0.08)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = "#475569";
                e.currentTarget.style.borderColor = "rgba(30,41,59,0.8)";
                e.currentTarget.style.background = "rgba(15,22,41,0.6)";
              }}
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", opacity: 0.4 }}>
          <span style={{ fontSize: "11px", fontFamily: "var(--font-mono), monospace", color: "#475569" }}>scroll</span>
          <ChevronDown size={16} color="#475569" />
        </div>
      </div>
    </section>
  );
}
