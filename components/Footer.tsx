"use client";
import { Terminal, GitFork, ExternalLink, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(30, 41, 59, 0.5)",
        padding: "40px 24px",
        background: "rgba(11, 15, 25, 0.8)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "6px",
              background: "linear-gradient(135deg, #3B82F6, #06B6D4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Terminal size={13} color="white" />
          </div>
          <span
            style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "13px",
              fontWeight: 600,
              color: "#475569",
            }}
          >
            sandesh<span style={{ color: "#3B82F6" }}>.dev</span>
          </span>
        </div>

        {/* Center: copyright */}
        <div
          style={{
            fontSize: "12px",
            color: "#374151",
            fontFamily: "var(--font-mono), monospace",
            textAlign: "center",
          }}
        >
          <span style={{ color: "#3B82F6" }}>©</span> {year} Sandesh V C
          &mdash; Built with Next.js & Tailwind
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: "12px" }}>
          {[
            { icon: GitFork, href: "https://github.com", label: "GitHub" },
            {
              icon: ExternalLink,
              href: "https://www.linkedin.com/in/sandesh-v-chougale-b7490a219",
              label: "LinkedIn",
            },
            {
              icon: Mail,
              href: "mailto:sandeshchougale93@gmail.com",
              label: "Email",
            },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#374151",
                textDecoration: "none",
                border: "1px solid rgba(30, 41, 59, 0.5)",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#3B82F6";
                e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#374151";
                e.currentTarget.style.borderColor = "rgba(30, 41, 59, 0.5)";
              }}
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
