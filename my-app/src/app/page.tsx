export default function Home() {
  return (
    <div className="space-y-10">
      <section className="py-8 md:py-12 border-b">
        <h1 className="uppercase tracking-tight">Crafted Performance</h1>
        <p className="mt-3 max-w-2xl">A minimal, precision-focused theme inspired by premium automotive design. Replace this text with your new homepage content.</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="uppercase text-sm text-gray-500">Highlight</h3>
          <p className="mt-2">Introduce your key product or service with a clean summary.</p>
        </div>
        <div className="card p-6">
          <h3 className="uppercase text-sm text-gray-500">Experience</h3>
          <p className="mt-2">Emphasize performance, quality, and attention to detail.</p>
        </div>
        <div className="card p-6">
          <h3 className="uppercase text-sm text-gray-500">Contact</h3>
          <p className="mt-2">Guide users to reach you or explore more.</p>
        </div>
      </section>
    </div>
  );
}
