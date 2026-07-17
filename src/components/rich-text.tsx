export function RichText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 text-sm leading-8 text-slate-600">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
