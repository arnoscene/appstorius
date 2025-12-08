"use client";

import { useState } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  url?: string;
  color: "red" | "blue" | "teal";
}

const projects: Project[] = [
  {
    id: "spelling-app",
    title: "Spelling Practice",
    description: "Interactive spelling learning app",
    url: "https://spelling.appstorius.com",
    color: "blue",
  },
  {
    id: "risk-assessment",
    title: "Risk Assessment",
    description: "Digital dynamic risk assessment forms",
    color: "teal",
  },
];

const colorStyles = {
  red: {
    border: "border-[#ff3366]/50",
    text: "text-[#ff3366]",
    glow: "hover:shadow-[0_0_20px_rgba(255,51,102,0.4)]",
    bg: "bg-[#ff3366]/10",
  },
  blue: {
    border: "border-[#3388ff]/50",
    text: "text-[#3388ff]",
    glow: "hover:shadow-[0_0_20px_rgba(51,136,255,0.4)]",
    bg: "bg-[#3388ff]/10",
  },
  teal: {
    border: "border-[#00c8c8]/50",
    text: "text-[#00c8c8]",
    glow: "hover:shadow-[0_0_20px_rgba(0,200,200,0.4)]",
    bg: "bg-[#00c8c8]/10",
  },
};

export function HudMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [emailRevealed, setEmailRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const revealEmail = () => {
    setEmailRevealed(true);
  };

  const copyEmail = () => {
    const email = ["hello", "appstorius.com"].join("@");
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Menu Button - Top Left */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300"
        style={{
          background: isOpen ? "rgba(0, 200, 200, 0.2)" : "rgba(0, 200, 200, 0.1)",
          border: "1px solid rgba(0, 200, 200, 0.4)",
          boxShadow: isOpen ? "0 0 20px rgba(0, 200, 200, 0.5)" : "0 0 10px rgba(0, 200, 200, 0.2)",
        }}
      >
        <div className="flex flex-col gap-1.5">
          <span
            className="block w-5 h-0.5 bg-[#00c8c8] transition-all duration-300"
            style={{
              transform: isOpen ? "rotate(45deg) translate(2px, 4px)" : "none",
              boxShadow: "0 0 5px rgba(0, 200, 200, 0.8)",
            }}
          />
          <span
            className="block w-5 h-0.5 bg-[#00c8c8] transition-all duration-300"
            style={{
              opacity: isOpen ? 0 : 1,
              boxShadow: "0 0 5px rgba(0, 200, 200, 0.8)",
            }}
          />
          <span
            className="block w-5 h-0.5 bg-[#00c8c8] transition-all duration-300"
            style={{
              transform: isOpen ? "rotate(-45deg) translate(2px, -4px)" : "none",
              boxShadow: "0 0 5px rgba(0, 200, 200, 0.8)",
            }}
          />
        </div>
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-in Panel */}
      <div
        className="fixed top-0 left-0 h-full z-40 w-80 md:w-96 transition-transform duration-300 ease-out"
        style={{
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          background: "linear-gradient(135deg, rgba(10, 10, 15, 0.95) 0%, rgba(10, 15, 20, 0.95) 100%)",
          borderRight: "1px solid rgba(0, 200, 200, 0.3)",
          boxShadow: isOpen ? "10px 0 40px rgba(0, 0, 0, 0.5)" : "none",
        }}
      >
        {/* Panel Header */}
        <div className="p-6 border-b border-[#00c8c8]/20">
          <h2
            className="text-xl font-bold tracking-wider"
            style={{
              fontFamily: "Orbitron, sans-serif",
              color: "#00c8c8",
              textShadow: "0 0 10px rgba(0, 200, 200, 0.5)",
            }}
          >
            PROJECTS
          </h2>
          <p className="text-sm text-[#00c8c8]/60 mt-1">Custom software solutions</p>
        </div>

        {/* Projects List */}
        <div className="p-4 space-y-3 overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
          {projects.map((project) => {
            const styles = colorStyles[project.color];
            return (
              <a
                key={project.id}
                href={project.url || "#"}
                target={project.url ? "_blank" : undefined}
                rel={project.url ? "noopener noreferrer" : undefined}
                className={`block p-4 rounded-lg border ${styles.border} ${styles.bg} ${styles.glow} transition-all duration-300`}
              >
                <h3
                  className={`font-semibold ${styles.text}`}
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mt-1">{project.description}</p>
                {project.url && (
                  <span className={`text-xs ${styles.text} opacity-60 mt-2 inline-block`}>
                    → Open Demo
                  </span>
                )}
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#00c8c8]/20">
          {!emailRevealed ? (
            <button
              onClick={revealEmail}
              className="w-full text-center py-3 rounded-lg border border-[#00c8c8]/50 text-[#00c8c8] hover:bg-[#00c8c8]/10 transition-all duration-300"
              style={{
                fontFamily: "Orbitron, sans-serif",
                textShadow: "0 0 10px rgba(0, 200, 200, 0.3)",
              }}
            >
              GET IN TOUCH
            </button>
          ) : (
            <div className="space-y-2">
              <div
                className="text-center text-[#00c8c8] text-sm"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {["hello", "appstorius.com"].join("@")}
              </div>
              <div className="flex gap-2">
                <a
                  href={`mailto:${["hello", "appstorius.com"].join("@")}`}
                  className="flex-1 text-center py-2 rounded-lg border border-[#00c8c8]/50 text-[#00c8c8] hover:bg-[#00c8c8]/10 transition-all duration-300 text-sm"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  EMAIL
                </a>
                <button
                  onClick={copyEmail}
                  className="flex-1 text-center py-2 rounded-lg border border-[#00ff88]/50 text-[#00ff88] hover:bg-[#00ff88]/10 transition-all duration-300 text-sm"
                  style={{ fontFamily: "Orbitron, sans-serif" }}
                >
                  {copied ? "COPIED!" : "COPY"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
