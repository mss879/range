import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [primary, secondary] = product.images;
  return (
    <Link href={`/collection/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-cloud">
        <Image
          src={primary}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-0"
        />
        {secondary && (
          <Image
            src={secondary}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 33vw"
            className="scale-105 object-cover opacity-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100"
          />
        )}
        <span className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-3 whitespace-nowrap bg-paper/95 px-5 py-2 text-[0.65rem] uppercase tracking-[0.18em] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View Piece
        </span>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-normal leading-tight">{product.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-stone">{product.colorName}</p>
        </div>
        <span className="mt-1 text-sm tabular-nums">{formatPrice(product.price, product.currency)}</span>
      </div>
    </Link>
  );
}
