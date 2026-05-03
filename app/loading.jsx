export default function Loading() {
  return (
    <div className="container-wide py-12">
      <div className="animate-pulse space-y-6">
        <div className="aspect-[2/1] rounded-2xl bg-ink-100 dark:bg-ink-800" />
        <div className="grid gap-8 md:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-[16/10] rounded-xl bg-ink-100 dark:bg-ink-800" />
              <div className="h-4 w-3/4 rounded bg-ink-100 dark:bg-ink-800" />
              <div className="h-3 w-1/2 rounded bg-ink-100 dark:bg-ink-800" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
