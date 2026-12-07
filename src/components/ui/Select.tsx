import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
}

export default function Select({ id, value, onChange, options, placeholder = 'Select...' }: SelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((opt) => opt.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className=" relative w-full">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-3 py-2 rounded-lg bg-surface border border-outline-variant text-on-surface font-body text-sm flex items-center justify-between gap-2 hover:bg-surface-container/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors"
      >
        <span className="truncate">{selected ? selected.label : placeholder}</span>
        <Icon
          name="expand_more"
          className={`text-lg text-on-surface-variant transition-transform duration-150 shrink-0 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className="no-scrollbar absolute z-50 mt-1.5 w-full max-h-56 overflow-y-auto rounded-xl bg-surface-card border border-outline-variant shadow-lg p-1"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full px-2.5 py-2 rounded-lg text-left font-body text-sm flex items-center justify-between gap-2 transition-colors ${
                    isSelected
                      ? 'bg-primary-container/70 text-on-surface font-medium'
                      : 'text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Icon name="check" className="text-base text-primary shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
