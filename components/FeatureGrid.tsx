type FeatureGridProps = {
  items: string[];
  columns?: number;
};

export default function FeatureGrid({ items, columns = 3 }: FeatureGridProps) {
  const gridCols =
    columns === 2
      ? "md:grid-cols-2"
      : columns === 4
        ? "md:grid-cols-4"
        : "md:grid-cols-3";

  return (
    <div className={`mt-8 grid gap-6 ${gridCols}`}>
      {items.map((item) => (
        <div key={item} className="border border-dark/10 bg-white/80 p-5 text-dark/80">
          <p className="text-base leading-relaxed">{item}</p>
        </div>
      ))}
    </div>
  );
}
