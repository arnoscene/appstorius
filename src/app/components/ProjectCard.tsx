"use client";

import { useState } from "react";
import type { Project } from "@/app/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [showEmbed, setShowEmbed] = useState(false);

  const colors = ["border-[--color-gold]", "border-[--color-red]", "border-[--color-green]"];
  const textColors = ["text-[--color-gold]", "text-[--color-red]", "text-[--color-green]"];

  return (
    <div className={`glass rounded-xl overflow-hidden card-hover border-l-4 ${colors[index % 3]}`}>
      {/* Preview area */}
      <div className="relative aspect-video bg-black/50">
        {showEmbed && project.embedEnabled && project.liveUrl ? (
          <iframe
            src={project.liveUrl}
            className="w-full h-full border-0"
            title={project.title}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-[--color-gold]/40 text-sm">
              {project.embedEnabled ? "Click to load preview" : "Preview coming soon"}
            </p>
          </div>
        )}

        {project.embedEnabled && !showEmbed && (
          <button
            onClick={() => setShowEmbed(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 hover:opacity-100 transition-opacity"
          >
            <span className="px-4 py-2 bg-[--color-gold] text-black rounded-lg font-bold">
              Load Preview
            </span>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className={`text-xl font-bold mb-2 ${textColors[index % 3]}`}>
          {project.title}
        </h3>
        <p className="text-[--color-gold]/70 mb-4 text-sm">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs bg-[--color-gold]/10 text-[--color-gold]/80 rounded border border-[--color-gold]/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[--color-green] hover:text-[--color-gold] text-sm font-medium transition-colors"
          >
            View Live Demo →
          </a>
        )}
      </div>
    </div>
  );
}
