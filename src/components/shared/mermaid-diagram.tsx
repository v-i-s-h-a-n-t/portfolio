"use client";

import { useTheme } from "next-themes";
import { Maximize, Minus, Plus, Workflow } from "lucide-react";
import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

type MermaidDiagramProps = {
  code: string;
  description: string;
  title: string;
};

// Mermaid has shared configuration; serialize theme setup and SVG generation.
let renderQueue: Promise<void> = Promise.resolve();

function getThemeVariables() {
  const styles = getComputedStyle(document.documentElement);
  const color = (name: string) => styles.getPropertyValue(name).trim();

  return {
    background: color("--background"),
    primaryColor: color("--card"),
    primaryTextColor: color("--foreground"),
    primaryBorderColor: color("--primary"),
    lineColor: color("--muted-foreground"),
    secondaryColor: color("--accent"),
    tertiaryColor: color("--muted"),
    clusterBkg: color("--muted"),
    clusterBorder: color("--border"),
    edgeLabelBackground: color("--background"),
    textColor: color("--foreground"),
    nodeTextColor: color("--foreground"),
    fontFamily: styles.fontFamily,
    fontSize: "14px",
  };
}

export function MermaidDiagram({
  code,
  description,
  title,
}: MermaidDiagramProps) {
  const { resolvedTheme } = useTheme();
  const diagramRef = useRef<HTMLDivElement>(null);
  const reactId = useId();
  const id = `mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    let cancelled = false;
    const diagram = diagramRef.current;
    if (!diagram) return;
    diagram.replaceChildren();
    setStatus("loading");

    const render = async () => {
      try {
        const { default: mermaid } = await import("mermaid");
        await document.fonts.ready;
        if (cancelled) return;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          secure: [
            "secure",
            "securityLevel",
            "startOnLoad",
            "maxTextSize",
            "suppressErrorRendering",
            "maxEdges",
          ],
          maxTextSize: 20_000,
          maxEdges: 500,
          suppressErrorRendering: true,
          theme: "base",
          look: "classic",
          htmlLabels: false,
          themeVariables: getThemeVariables(),
          flowchart: {
            curve: "basis",
            nodeSpacing: 36,
            rankSpacing: 48,
            padding: 18,
          },
        });
        const { svg } = await mermaid.render(id, code);
        if (cancelled) return;
        // Mermaid sanitizes its generated SVG under strict security level.
        diagram.innerHTML = svg;
        // Measure the mounted drawing: inherited page styles can change Mermaid's
        // initial bounds. Include every node and label with breathing room.
        const drawing = diagram.querySelector("svg");
        if (drawing) {
          const bounds = drawing.getBBox();
          const padding = 24;
          drawing.style.maxWidth = `calc(${bounds.width + padding * 2}px * var(--diagram-zoom, 1))`;
          drawing.setAttribute(
            "viewBox",
            `${bounds.x - padding} ${bounds.y - padding} ${bounds.width + padding * 2} ${bounds.height + padding * 2}`,
          );
        }
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("error");
      }
    };
    renderQueue = renderQueue.then(render, render);

    return () => {
      cancelled = true;
      diagram.replaceChildren();
    };
  }, [code, id, resolvedTheme]);

  return (
    <div className="mdx-diagram">
      <figure className="mdx-diagram__figure">
        <figcaption className="mdx-diagram__header" id={`${id}-title`}>
          <span className="mdx-diagram__badge">
            <Workflow size={16} aria-hidden="true" /> Technical diagram
          </span>
          <span className="mdx-diagram__title">{title}</span>
        </figcaption>
        <div
          className="mdx-diagram__toolbar"
          role="group"
          aria-label={`${title} zoom controls`}
        >
          <span className="mdx-diagram__hint">
            Scroll to explore · zoom for detail
          </span>
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom <= 75}
            onClick={() => setZoom((value) => Math.max(75, value - 25))}
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <output aria-live="polite" aria-label="Diagram zoom">
            {zoom}%
          </output>
          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom >= 200}
            onClick={() => setZoom((value) => Math.min(200, value + 25))}
          >
            <Plus size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Reset diagram zoom"
            onClick={() => setZoom(100)}
          >
            <Maximize size={16} aria-hidden="true" />
          </button>
        </div>
        {status !== "ready" ? (
          <p className="mdx-diagram__status" role="status">
            {status === "loading"
              ? "Preparing diagram…"
              : "The diagram could not be rendered. Read its description or source below."}
          </p>
        ) : null}
        <div
          className="mdx-diagram__viewport"
          role="region"
          tabIndex={0}
          aria-label={`${title}, scrollable diagram`}
        >
          <div
            aria-describedby={`${id}-description`}
            aria-labelledby={`${id}-title`}
            aria-roledescription="diagram"
            aria-busy={status === "loading"}
            className="mdx-diagram__canvas"
            style={
              {
                width: `${zoom}%`,
                minWidth: `${(36 * zoom) / 100}rem`,
                "--diagram-zoom": zoom / 100,
              } as CSSProperties
            }
            ref={diagramRef}
            role="img"
          />
        </div>
        <p className="mdx-diagram__description" id={`${id}-description`}>
          {description}
        </p>
      </figure>
      <details className="mdx-diagram__source">
        <summary>View diagram source</summary>
        <pre>
          <code>{code}</code>
        </pre>
      </details>
    </div>
  );
}
