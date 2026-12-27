type Props<T extends string | number> = {
  label: string;
  options: { value: T; text: string }[];
  selected: T;
  onSelect: (value: T) => void;
};

/** A row of buttons. One of them is always selected. */
export function Choices<T extends string | number>(props: Props<T>) {
  const { label, options, selected, onSelect } = props;
  return (
    <div className="row first" role="group" aria-label={label}>
      {options.map(({ value, text }) => (
        <button
          key={value}
          className="chip"
          aria-pressed={value === selected}
          onClick={() => onSelect(value)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
