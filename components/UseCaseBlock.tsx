type UseCase = {
  title: string;
  description: string;
};

type UseCaseBlockProps = {
  items: UseCase[];
  note?: string;
};

export default function UseCaseBlock({ items, note }: UseCaseBlockProps) {
  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {items.map((item) => (
        <div key={item.title} className="border border-dark/10 bg-white/80 p-6">
          <h3 className="text-lg font-semibold text-dark">{item.title}</h3>
          <p className="mt-3 text-base text-dark/80">{item.description}</p>
        </div>
      ))}
      {note ? <p className="md:col-span-2 text-sm text-dark/60">{note}</p> : null}
    </div>
  );
}
