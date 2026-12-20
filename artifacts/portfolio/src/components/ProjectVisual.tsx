import { BarChart3, Code2, FileCheck2, Table2 } from "lucide-react";
import type { ProjectVisual as ProjectVisualType } from "@/content";

export function ProjectVisual({
  type,
  number,
}: {
  type: ProjectVisualType;
  number: string;
}) {
  if (type === "louisiana" || type === "aging") {
    const audit = type === "louisiana";
    return (
      <div className="project-visual tableau-preview">
        <span className="visual-number">{number}</span>
        <img src={audit ? "/louisiana.png" : "/aging.png"}
          alt={audit ? "Louisiana audit findings by year, category and government type" : "Receivables aging with the 90+ day bucket selected"} />
        <span className="visual-label">
          <BarChart3 aria-hidden="true" size={18} /> {audit ? "Tableau" : "Tableau · 90+ days selected"}
        </span>
      </div>
    );
  }

  if (type === "accounting") {
    return (
      <div
        className="project-visual visual-accounting"
        aria-label="Abstract accounting workpaper preview"
      >
        <span className="visual-number">{number}</span>
        <div className="worksheet-stack">
          <div className="worksheet-sheet sheet-back" />
          <div className="worksheet-sheet sheet-front">
            <div className="worksheet-title">
              <span />
              <span />
            </div>
            <div className="worksheet-rows">
              {Array.from({ length: 6 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
            <FileCheck2 aria-hidden="true" className="worksheet-check" />
          </div>
        </div>
        <div className="visual-label">
          <Table2 aria-hidden="true" size={18} /> Accounting workpapers
        </div>
      </div>
    );
  }

  if (type === "grc") {
    return (
      <div
        className="project-visual visual-grc"
        aria-label="Abstract GRC toolkit preview"
      >
        <span className="visual-number">{number}</span>
        <div className="terminal-window">
          <div className="terminal-bar">
            <i />
            <i />
            <i />
          </div>
          <div className="terminal-lines">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="terminal-status">
            <i /> checks documented
          </div>
        </div>
        <div className="visual-label">
          <Code2 aria-hidden="true" size={18} /> Controls automation
        </div>
      </div>
    );
  }

  return (
    <div
      className="project-visual visual-portfolio"
      aria-label="Abstract portfolio website preview"
    >
      <span className="visual-number">{number}</span>
      <div className="browser-window">
        <div className="window-bar">
          <i />
          <i />
          <i />
        </div>
        <div className="browser-layout">
          <div className="browser-copy">
            <span />
            <span />
            <span />
          </div>
          <div className="browser-panel" />
        </div>
      </div>
      <div className="visual-label">
        <Code2 aria-hidden="true" size={18} /> React + TypeScript
      </div>
    </div>
  );
}
