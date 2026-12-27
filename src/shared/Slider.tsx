type Props = {
  id: string;
  label: string;
  text?: string; // Shown instead of the number
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
};

export function Slider({ id, label, text, value, min, max, step = 1, onChange }: Props) {
  return (
    <>
      <label htmlFor={id} className="slider">
        {label} <strong>{text ?? value}</strong>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </>
  );
}
