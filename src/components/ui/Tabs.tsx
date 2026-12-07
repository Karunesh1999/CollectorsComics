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
      className="grid gap-1 p-1 rounded-xl bg-surface-card border border-outline-variant shadow-sm"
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
            className={`py-2 px-gutter-md rounded-lg font-label transition-all duration-200 ${
              size === 'lg' ? 'text-label-lg' : 'text-label-md'
            } ${
              active
                ? 'bg-primary text-on-primary shadow-sm font-semibold'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container/60'
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
