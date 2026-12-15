export function Swatches({
  colors = ["#ff6b4a", "#5b6dff", "#ffd23f", "#ff85c0"],
  className,
}: {
  colors?: string[];
  className?: string;
}) {
  return (
    <span className={`swatches ${className ?? ""}`} aria-hidden="true">
      {colors.map((color, index) => (
        <i key={`${color}-${index}`} style={{ background: color }} />
      ))}
    </span>
  );
}

export function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}
