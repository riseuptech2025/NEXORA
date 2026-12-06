import { useMemo, useState } from 'react';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 101 }, (_, index) => CURRENT_YEAR - index);

function getParts(value = '') {
  const [year = '', month = '', day = ''] = value.split('-');
  return { year, month, day };
}

export default function DobSelect({ value = '', onChange, disabled = false, variant = 'light' }) {
  const [selection, setSelection] = useState(() => getParts(value));
  const { year, month, day } = selection;

  const daysInMonth = useMemo(
    () => year && month ? new Date(Number(year), Number(month), 0).getDate() : 31,
    [year, month]
  );
  const days = useMemo(
    () => Array.from({ length: daysInMonth }, (_, index) => index + 1),
    [daysInMonth]
  );

  const isDark = variant === 'dark';
  const selectClass = isDark
    ? 'w-full rounded-xl border border-white/10 bg-[#0A1C4F] px-3 py-3 text-sm text-white outline-none transition focus:border-[#00A3FF]'
    : 'w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#00A3FF] focus:ring-4 focus:ring-[#00A3FF]/10';

  const updateSelection = (field, nextValue) => {
    const next = { ...selection, [field]: nextValue };
    if (next.year && next.month && next.day) {
      const maxDay = new Date(Number(next.year), Number(next.month), 0).getDate();
      next.day = String(Math.min(Number(next.day), maxDay)).padStart(2, '0');
    }

    setSelection(next);
    onChange(
      next.year && next.month && next.day
        ? `${next.year}-${next.month}-${next.day}`
        : ''
    );
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      <select
        aria-label="Birth year"
        value={year}
        onChange={(event) => updateSelection('year', event.target.value)}
        disabled={disabled}
        className={selectClass}
      >
        <option value="">Year</option>
        {YEARS.map((item) => (
          <option key={item} value={item}>{item}</option>
        ))}
      </select>

      <select
        aria-label="Birth month"
        value={month}
        onChange={(event) => updateSelection('month', event.target.value)}
        disabled={disabled}
        className={selectClass}
      >
        <option value="">Month</option>
        {MONTHS.map((label, index) => {
          const item = String(index + 1).padStart(2, '0');
          return <option key={item} value={item}>{label}</option>;
        })}
      </select>

      <select
        aria-label="Birth day"
        value={day}
        onChange={(event) => updateSelection('day', event.target.value)}
        disabled={disabled}
        className={selectClass}
      >
        <option value="">Day</option>
        {days.map((item) => {
          const formatted = String(item).padStart(2, '0');
          return <option key={formatted} value={formatted}>{item}</option>;
        })}
      </select>
    </div>
  );
}
