import Image from "next/image";
import type { Product } from "@/lib/bakery";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg font-semibold text-foreground">
            {product.name}
          </h3>
          <span className="text-sm font-semibold text-muted-foreground">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">
          {product.description}
        </p>
      </div>
    </article>
  );
}
