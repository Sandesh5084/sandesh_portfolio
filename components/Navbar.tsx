"use client";
import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s ease",
        background: scrolled
          ? "rgba(11, 15, 25, 0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(30, 41, 59, 0.8)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
          {/* Logo */}
          <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", textDecoration: "none" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "linear-gradient(135deg, #3B82F6, #06B6D4)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Terminal size={16} color="white" />
            </div>
            <span style={{
              fontFamily: "var(--font-mono), monospace",
              fontSize: "15px", fontWeight: 600, color: "#F1F5F9",
            }}>
              sandesh<span style={{ color: "#3B82F6" }}>.dev</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }} className="hidden-mobile">
            {navLinks.map((link, i) => (
              <a key={link.href} href={link.href} style={{
                padding: "6px 14px", borderRadius: "6px",
                fontSize: "13px", fontWeight: 500, color: "#94A3B8",
                textDecoration: "none", transition: "all 0.2s",
                fontFamily: "var(--font-mono), monospace",
              }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.color = "#F1F5F9";
                  (e.target as HTMLElement).style.background = "rgba(59,130,246,0.08)";
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.color = "#94A3B8";
                  (e.target as HTMLElement).style.background = "transparent";
                }}
              >
                <span style={{ color: "rgba(59,130,246,0.5)", marginRight: "4px", fontSize: "11px" }}>0{i + 1}.</span>
                {link.label}
              </a>
            ))}
            <a href="mailto:sandeshchougale93@gmail.com" style={{
              marginLeft: "8px", padding: "7px 16px", borderRadius: "7px",
              fontSize: "13px", fontWeight: 600, color: "#3B82F6",
              textDecoration: "none", fontFamily: "var(--font-mono), monospace",
              border: "1px solid rgba(59,130,246,0.4)",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => {
                (e.target as HTMLElement).style.background = "rgba(59,130,246,0.1)";
                (e.target as HTMLElement).style.borderColor = "#3B82F6";
              }}
              onMouseLeave={e => {
                (e.target as HTMLElement).style.background = "transparent";
                (e.target as HTMLElement).style.borderColor = "rgba(59,130,246,0.4)";
              }}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none", border: "none", color: "#94A3B8", cursor: "pointer",
              padding: "6px",
            }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{
            padding: "12px 0 20px",
            borderTop: "1px solid rgba(30, 41, 59, 0.6)",
            display: "flex", flexDirection: "column", gap: "4px",
          }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "10px 8px", fontSize: "14px", color: "#94A3B8",
                  textDecoration: "none", fontFamily: "var(--font-mono), monospace",
                  borderRadius: "6px",
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .hidden-mobile { display: flex; }
        .show-mobile { display: none; }
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </header>
  );
}
