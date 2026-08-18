const PAGES = [
  { id: 'methodology', label: 'Methodology' },
  { id: 'overview', label: '1. Overview' },
  { id: 'timeline', label: '2. Event Timeline' },
  { id: 'industry', label: '3. Industry Impact' },
  { id: 'conclusion', label: '4. Conclusion' },
];

export default function Nav({ active, onChange }) {
  return (
    <nav>
      {PAGES.map((p) => (
        <button
          key={p.id}
          className={active === p.id ? 'active' : ''}
          onClick={() => onChange(p.id)}
        >
          {p.label}
        </button>
      ))}
    </nav>
  );
}
