import mermaid from "mermaid";
import { useEffect, useId, useRef } from "react";
import styles from "./MermaidDiagram.module.css";

let initialized = false;

function ensureInitialized() {
  if (!initialized) {
    mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: "neutral" });
    initialized = true;
  }
}

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderId = `mermaid-${useId().replace(/:/g, "")}`;

  useEffect(() => {
    ensureInitialized();
    let cancelled = false;

    mermaid.render(renderId, chart).then(({ svg }) => {
      if (!cancelled && containerRef.current) {
        containerRef.current.innerHTML = svg;
      }
    });

    return () => {
      cancelled = true;
    };
  }, [chart, renderId]);

  return <div className={styles.diagram} ref={containerRef} />;
}
