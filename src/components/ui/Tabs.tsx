interface TabsProps<T extends string> {
  tabs: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  size?: 'md' | 'lg';
}

export default function Tabs<T extends string>({ tabs, value, onChange, size = 'md' }: TabsProps<T>) {
  return (
    <div
      role="tablist"
      className="grid gap-gutter-xs p-1 rounded bg-surface-container"
      style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}
    >
      {tabs.map((t) => {
        const active = t.value === value;
        return (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.value)}
            className={`py-gutter-sm px-gutter-md rounded-sm text-on-surface font-label ${
              size === 'lg' ? 'text-label-lg' : 'text-label-md'
            } ${active ? 'bg-surface-card' : 'hover:bg-surface-card'}`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
