import { Fragment, type ElementType, type ReactNode } from "react";

interface LinesProps {
  /** Elke regel schuift apart omhoog. Laatste teken "." wordt goud. */
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  /** Extra vertraging in ms */
  delay?: number;
}

/** Kop die regel voor regel uit een masker omhoog komt. */
export default function Lines({ lines, as: Tag = "h2", className = "", delay = 0 }: LinesProps) {
  return (
    <Tag className={`display ${className}`} data-reveal="lines" style={{ "--d": delay } as React.CSSProperties}>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="ln">
            <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}

/** Zet een gouden punt achter een woord: <Punt>werk</Punt> → werk. */
export function Punt({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <span className="dot">.</span>
    </>
  );
}
