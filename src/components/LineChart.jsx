export default function LineChart({ series, color }) {
  const w = 460, h = 220, padL = 44, padR = 15, padT = 15, padB = 34;
  const values = series.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const stepX = (w - padL - padR) / (series.length - 1);

  const x = (i) => padL + i * stepX;
  const y = (v) => padT + (h - padT - padB) * (1 - (v - min) / range);

  const path = series
    .map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`)
    .join(' ');
  const area = `${path} L${x(series.length - 1).toFixed(1)},${(h - padB).toFixed(1)} L${x(0).toFixed(1)},${(h - padB).toFixed(1)} Z`;

  const gridlines = [0, 1, 2, 3].map((g) => {
    const gy = padT + (h - padT - padB) * (g / 3);
    const gv = (max - (range * g) / 3).toFixed(1);
    return (
      <g key={g}>
        <line x1={padL} y1={gy} x2={w - padR} y2={gy} stroke="#E1E4E9" strokeWidth="1" />
        <text x={padL - 6} y={gy + 3} textAnchor="end" className="pt-label">{gv}</text>
      </g>
    );
  });

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
      {gridlines}
      <path d={area} fill={color} opacity="0.12" />
      <path d={path} fill="none" stroke={color} strokeWidth="2.2" />
      {series.map((d, i) => (
        <circle key={i} className="dot" cx={x(i)} cy={y(d.value)} r="3.5" stroke={color} />
      ))}
      {series.map((d, i) => (
        <text key={`v${i}`} x={x(i)} y={y(d.value) - 8} textAnchor="middle" className="pt-label" fill={color}>
          {d.value}
        </text>
      ))}
      {series.map((d, i) => (
        <text key={`l${i}`} x={x(i)} y={h - padB + 16} textAnchor="middle" className="pt-label">
          {d.label}
        </text>
      ))}
    </svg>
  );
}
