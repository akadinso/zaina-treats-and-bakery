import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Image
          src="/bg.png"
          alt="Zaina Treats & Bakery Background"
          width={1920}
          height={800}
          className="absolute inset-0 hidden md:block top-0 left-0 -z-10 w-full h-full object-cover"
        />
        <div className="mx-auto grid items-center gap-12 lg:grid-cols-2">
          <div className="bakery-fade-up">
            <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              Freshly baked daily
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Zaina&apos;s Treats &amp; Bakery
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Handcrafted cakes, cookies, and pastries — baked fresh every
              morning with love.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#menu"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Browse the Menu
              </a>
              <a
                href="#visit"
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-secondary"
              >
                Visit Us
              </a>
            </div>
          </div>
          <div className="bakery-fade-up" style={{ animationDelay: "150ms" }}>
            <Image
              src="/image-pops.jpeg"
              alt="Bakery treats"
              width={675}
              height={450}
              loading="eager"
              className="h-auto aspect-auto lg:block lg:w-5/7 mx-auto object-contain rounded-2xl shadow-xl"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
