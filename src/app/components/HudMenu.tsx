"use client";

import { useState, useEffect } from "react";

interface Project {
  id: string;
  title: string;
  description: string;
  url?: string;
  comingSoon?: boolean;
}

interface Category {
  id: string;
  title: string;
  description: string;
  color: "red" | "blue" | "teal";
  projects: Project[];
}

const categories: Category[] = [
  {
    id: "educational",
    title: "Educational",
    description: "Learning & skill development",
    color: "blue",
    projects: [
      {
        id: "spelling-app",
        title: "Spelling Practice",
        description: "Interactive spelling app for children",
        url: "https://spelling.appstorius.com",
      },
    ],
  },
  {
    id: "health-safety",
    title: "Health & Safety",
    description: "Workplace safety & compliance",
    color: "teal",
    projects: [
      {
        id: "graft",
        title: "GRAFT - Guided Risk Assessment Field Tool",
        description: "Getting you home safely",
        url: "https://graft.appstorius.com",
      },
    ],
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
  const [playerActive, setPlayerActive] = useState(false);
  const [exploding, setExploding] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  // Listen for player taking control
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const controlKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "W", "a", "A", "s", "S", "d", "D"];
      if (controlKeys.includes(e.key) && !playerActive) {
        setExploding(true);
        setTimeout(() => {
          setPlayerActive(true);
          setExploding(false);
        }, 500);
      }
    };
    const handleGameReset = () => {
      setPlayerActive(false); // Bring back 1UP
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("gameReset", handleGameReset);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("gameReset", handleGameReset);
    };
  }, [playerActive]);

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
      {/* Menu Button - Bottom left on mobile, top left on desktop */}
      <div className="fixed bottom-4 md:bottom-auto md:top-4 left-4 z-50 flex items-center gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 flex items-center justify-center rounded-lg transition-all duration-300"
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
        {/* 1UP indicator - hidden for now */}
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-in Panel */}
      <div
        className="fixed top-0 left-0 h-full z-40 w-80 md:w-96 transition-transform duration-300 ease-out flex flex-col"
        style={{
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          background: "linear-gradient(135deg, rgba(10, 10, 15, 0.95) 0%, rgba(10, 15, 20, 0.95) 100%)",
          borderRight: "1px solid rgba(0, 200, 200, 0.3)",
          boxShadow: isOpen ? "10px 0 40px rgba(0, 0, 0, 0.5)" : "none",
        }}
      >
        {/* Panel Header */}
        <div className="p-6 pt-16 border-b border-[#00c8c8]/20 flex-shrink-0">
          <h2
            className="text-xl font-bold tracking-wider text-center md:text-right"
            style={{
              fontFamily: "Orbitron, sans-serif",
              color: "#00c8c8",
              textShadow: "0 0 10px rgba(0, 200, 200, 0.5)",
            }}
          >
            PROJECTS
          </h2>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto">
          {/* About Section */}
          <div className="p-4 border-b border-[#00c8c8]/20">
            <p className="text-sm text-gray-300 leading-relaxed mb-2">
              <span className="text-[#00ff88]">Hi, I'm Arnold.</span>
            </p>
            <p className="text-sm text-gray-400 leading-relaxed">
              I craft unique software experiences - from playful interfaces to practical tools.
              Turning ideas into reality, one pixel at a time.
            </p>
          </div>

          {/* Categories List */}
          <div className="p-4 space-y-3">
            {categories.map((category) => {
            const styles = colorStyles[category.color];
            const isExpanded = expandedCategories.has(category.id);

            return (
              <div key={category.id} className="space-y-2">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className={`w-full p-4 rounded-lg border ${styles.border} ${styles.bg} ${styles.glow} transition-all duration-300 text-left`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3
                        className={`font-semibold ${styles.text}`}
                        style={{ fontFamily: "Orbitron, sans-serif" }}
                      >
                        {category.title}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">{category.description}</p>
                    </div>
                    <span
                      className={`${styles.text} transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
                    >
                      ▼
                    </span>
                  </div>
                </button>

                {/* Projects (expandable) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <div className="pl-4 space-y-2">
                    {category.projects.map((project) => {
                      if (project.comingSoon) {
                        return (
                          <div
                            key={project.id}
                            className="block p-3 rounded-lg border border-gray-600/30 bg-gray-800/30 opacity-60"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-400">{project.title}</span>
                              <span
                                className="text-xs px-2 py-0.5 rounded border border-[#00c8c8]/40 text-[#00c8c8]/70"
                                style={{ fontFamily: "Orbitron, sans-serif" }}
                              >
                                IN DEV
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">{project.description}</p>
                          </div>
                        );
                      }

                      return (
                        <a
                          key={project.id}
                          href={project.url || "#"}
                          target={project.url ? "_blank" : undefined}
                          rel={project.url ? "noopener noreferrer" : undefined}
                          className={`block p-3 rounded-lg border border-gray-600/30 bg-gray-800/30 hover:bg-gray-700/30 transition-all duration-300`}
                        >
                          <span className="text-sm text-gray-300">{project.title}</span>
                          <p className="text-xs text-gray-500 mt-1">{project.description}</p>
                          {project.url && (
                            <span className={`text-xs ${styles.text} opacity-60 mt-1 inline-block`}>
                              → Open
                            </span>
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>

        {/* Footer - compact on mobile (right side), full width on desktop */}
        <div className="flex-shrink-0 p-4 md:p-6 border-t border-[#00c8c8]/20">
          {!emailRevealed ? (
            <button
              onClick={revealEmail}
              className="px-4 py-2 md:w-full md:py-3 text-center rounded-lg border border-[#00c8c8]/50 text-[#00c8c8] hover:bg-[#00c8c8]/10 transition-all duration-300 text-xs md:text-base"
              style={{
                fontFamily: "Orbitron, sans-serif",
                textShadow: "0 0 10px rgba(0, 200, 200, 0.3)",
              }}
            >
              CONTACT
            </button>
          ) : (
            <div className="flex md:flex-col gap-2">
              <div
                className="hidden md:block text-center text-[#00c8c8] text-sm mb-1"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {["hello", "appstorius.com"].join("@")}
              </div>
              <a
                href={`mailto:${["hello", "appstorius.com"].join("@")}`}
                className="px-3 py-2 md:flex-1 text-center rounded-lg border border-[#00c8c8]/50 text-[#00c8c8] hover:bg-[#00c8c8]/10 transition-all duration-300 text-xs md:text-sm"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                EMAIL
              </a>
              <button
                onClick={copyEmail}
                className="px-3 py-2 md:flex-1 text-center rounded-lg border border-[#00c8c8]/50 text-[#00c8c8] hover:bg-[#00c8c8]/10 transition-all duration-300 text-xs md:text-sm"
                style={{ fontFamily: "Orbitron, sans-serif" }}
              >
                {copied ? "COPIED!" : "COPY"}
              </button>
            </div>
          )}
          {/* Powered by - bottom credit */}
          <a
            href="https://rwsdk.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block text-center text-xs text-gray-600 hover:text-[#00c8c8] transition-colors duration-300 mt-4"
          >
            Powered by RedwoodSDK
          </a>
        </div>
      </div>
    </>
  );
}
