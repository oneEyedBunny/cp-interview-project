import { useEffect, useRef, type ReactNode } from "react";
import { CSSTransition } from "react-transition-group";
import styles from "./Expander.module.css";

interface ExpanderProps {
  in: boolean;
  id?: string;
  children: ReactNode;
}

export function Expander({ in: expanded, id, children }: ExpanderProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (nodeRef.current) {
      const height = nodeRef.current.scrollHeight;
      nodeRef.current.style.setProperty("--expander-height", `${height}px`);
    }
  }, [expanded]);

  return (
    <CSSTransition
      in={expanded}
      timeout={200}
      classNames={{
        enter: styles["expander-enter"],
        enterActive: styles["expander-enter-active"],
        exit: styles["expander-exit"],
        exitActive: styles["expander-exit-active"],
      }}
      unmountOnExit
      nodeRef={nodeRef}
    >
      <div ref={nodeRef} id={id}>
        {children}
      </div>
    </CSSTransition>
  );
}
