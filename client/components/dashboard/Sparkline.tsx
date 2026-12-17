interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color: string;
  className?: string;
}

function buildPath(values: number[], w: number, h: number, pad = 2) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const stepX = (w - pad * 2) / (values.length - 1 || 1);
  const points = values.map((v, i) => [
    pad + i * stepX,
    pad + (h - pad * 2) * (1 - (v - min) / span),
  ]);
  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  const [lastX] = points[points.length - 1];
  const [firstX] = points[0];
  const area = `${line} L${lastX.toFixed(1)},${h} L${firstX.toFixed(1)},${h} Z`;
  return { line, area };
}

export function Sparkline({
  data,
  width = 68,
  height = 24,
  color,
  className,
}: SparklineProps) {
  const { line, area } = buildPath(data, width, height);
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{ flexShrink: 0 }}
    >
      <path d={area} fill={color} opacity={0.14} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
