type Line = { name: string; values: number[] };

type Props = {
  lines: Line[];
  steps: number; // How many steps fit on the chart
  highest: number;
  marked?: number; // A step to point at
};

const WIDTH = 600;
const HEIGHT = 240;

/** Shows how numbers change, step by step. */
export function Chart({ lines, steps, highest, marked }: Props) {
  const toX = (step: number) => (step / steps) * WIDTH;
  const toY = (value: number) => HEIGHT - (Math.min(value, highest) / highest) * HEIGHT;
  const place = (values: number[]) => values[Math.min(marked ?? Infinity, values.length - 1)];

  return (
    <figure className="chart">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={lines
          .map(({ name, values }) => `${name}: ${place(values).toFixed(2)}`)
          .join(", ")}
      >
        {marked !== undefined && (
          <line x1={toX(marked)} x2={toX(marked)} y1="0" y2={HEIGHT} className="marked" />
        )}
        {lines.map(({ name, values }, index) => (
          <polyline
            key={name}
            className={`line-${index}`}
            points={values.map((value, step) => `${toX(step)},${toY(value)}`).join(" ")}
          />
        ))}
      </svg>
      <figcaption>
        {lines.map(({ name, values }, index) => (
          <span key={name}>
            <i className={`key-${index}`} /> {name} <strong>{place(values).toFixed(2)}</strong>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
