import { stats } from "@/lib/bakery";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            About Us
          </h2>
          <p className="mt-3 text-muted-foreground">
            A neighborhood bakery with a simple promise: honest ingredients,
            careful baking, and treats worth sharing.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-8 text-center"
            >
              <p className="text-4xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
