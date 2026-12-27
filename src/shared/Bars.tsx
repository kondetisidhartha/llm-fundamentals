type Bar = { label: string; value: number; text: string; isMuted?: boolean };

/** A simple bar chart. The longest bar fills the space, unless a maximum is given. */
export function Bars({ bars, max }: { bars: Bar[]; max?: number }) {
  const longest = max ?? Math.max(...bars.map(({ value }) => value), 0.0001);
  return (
    <ul className="bars">
      {bars.map(({ label, value, text, isMuted }) => (
        <li key={label} className={isMuted ? "muted" : ""}>
          <span className="name">{label}</span>
          <span className="track">
            <span style={{ width: `${Math.min(100, (value / longest) * 100)}%` }} />
          </span>
          <span className="value">{text}</span>
        </li>
      ))}
    </ul>
  );
}
