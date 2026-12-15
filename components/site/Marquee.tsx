import { Spark } from "@/components/site/icons";

/** Band met grote woorden die oneindig doorloopt. */
export default function Band({ woorden, terug = false, duur = 48 }: { woorden: string[]; terug?: boolean; duur?: number }) {
  return (
    <div className="band" aria-label={woorden.join(", ")}>
      <div className={`marquee ${terug ? "terug" : ""}`} style={{ "--duur": `${duur}s` } as React.CSSProperties} aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="marquee-baan" key={k}>
            {woorden.map((w, i) => (
              <span className={`band-item ${i % 2 ? "hol" : ""}`} key={i}>
                {w}
                <Spark />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
