import { products } from "@/lib/bakery";
import ProductCard from "./ProductCard";

export default function Menu() {
  return (
    <section id="menu" className="scroll-mt-24 bg-muted-foreground py-16 sm:py-24">
      <div className="mx-auto max-w-full px-4 sm:px-6">
        <div className="mx-auto max-w-full text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Our Menu
          </h2>
          <p className="mt-3 text-muted">
            A selection of freshly baked favorites, made in small batches
            every morning.
          </p>
        </div>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
