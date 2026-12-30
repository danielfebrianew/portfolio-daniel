export function ContentUnavailable({ label, id }: { label: string; id?: string }) {
  return (
    <section id={id} role="status" className="mx-auto w-full max-w-6xl px-6 py-12 font-mono text-sm">
      {label} temporarily unavailable. Please refresh the page in a moment.
    </section>
  );
}
