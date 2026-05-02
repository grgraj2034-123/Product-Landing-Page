import Link from "next/link";
import { product } from "@/lib/product";
import { formatCurrency } from "@/lib/order";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const orderId = typeof params.orderId === "string" ? params.orderId : "Pending";
  const productName =
    typeof params.product === "string" ? params.product : product.name;
  const quantity = Number(
    typeof params.quantity === "string" ? params.quantity : "1",
  );
  const total = Number(
    typeof params.total === "string" ? params.total : String(product.salePrice),
  );

  return (
    <main className="shell section-space">
      <section className="glass mx-auto max-w-3xl rounded-[2.5rem] px-6 py-10 text-center md:px-10">
        <div className="badge">Order confirmed by system</div>
        <h1 className="mt-6 text-5xl font-black tracking-[-0.04em]">
          Thank you for your order!
        </h1>
        <p className="section-copy mx-auto mt-5 max-w-2xl text-lg">
          Our sales representative will call you soon to confirm your order.
        </p>

        <div className="mt-8 grid gap-4 text-left md:grid-cols-2">
          <div className="rounded-[1.8rem] bg-white/70 p-5">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(31,47,29,0.5)]">
              Order ID
            </div>
            <div className="mt-2 text-xl font-bold">{orderId}</div>
          </div>
          <div className="rounded-[1.8rem] bg-white/70 p-5">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(31,47,29,0.5)]">
              Payment Method
            </div>
            <div className="mt-2 text-xl font-bold">Cash On Delivery</div>
          </div>
          <div className="rounded-[1.8rem] bg-white/70 p-5">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(31,47,29,0.5)]">
              Product Ordered
            </div>
            <div className="mt-2 text-xl font-bold">{productName}</div>
          </div>
          <div className="rounded-[1.8rem] bg-white/70 p-5">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(31,47,29,0.5)]">
              Quantity
            </div>
            <div className="mt-2 text-xl font-bold">{quantity} kg</div>
          </div>
          <div className="rounded-[1.8rem] bg-white/70 p-5 md:col-span-2">
            <div className="text-sm uppercase tracking-[0.18em] text-[rgba(31,47,29,0.5)]">
              Total Price
            </div>
            <div className="mt-2 text-3xl font-black text-[var(--brand)]">
              {formatCurrency(total)}
            </div>
          </div>
        </div>

        <Link href="/" className="cta-primary mt-8">
          Back to Home
        </Link>
      </section>
    </main>
  );
}
