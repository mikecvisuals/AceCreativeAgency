import { Pijl } from "@/components/site/icons";

/** Opent de social test (zie SocialTest.tsx), werkt ook vanuit servercomponenten. */
export default function TestKnop({ label = "Doe de social test", style }: { label?: string; style?: React.CSSProperties }) {
  return (
    <button type="button" className="test-knop" data-social-test style={style}>
      <span className="test-knop-label">{label}</span>
      <small>2 min</small>
      <Pijl size={14} />
    </button>
  );
}
