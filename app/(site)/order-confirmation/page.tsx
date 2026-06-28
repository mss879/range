import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 py-32 text-center">
      <p className="eyebrow">Thank You</p>
      <h1 className="mt-6 max-w-2xl font-display text-4xl font-light leading-tight md:text-6xl">
        Your order has been received.
      </h1>
      {order && (
        <p className="mt-6 text-sm uppercase tracking-[0.16em] text-stone">
          Order Reference — <span className="text-ink">{order}</span>
        </p>
      )}
      <p className="mt-6 max-w-md text-base font-light leading-relaxed text-stone">
        A confirmation has been sent to your email. Our client services team will
        be in touch shortly to arrange payment and delivery of your pieces.
      </p>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link href="/collection" className="btn btn-solid">
          Continue Shopping
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Contact Client Services
        </Link>
      </div>
    </div>
  );
}
