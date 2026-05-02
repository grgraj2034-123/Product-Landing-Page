import { calculatePricing, product } from "@/lib/product";
import { formatCurrency } from "@/lib/order";

export function OrderSummaryCard({ quantity }: { quantity: number }) {
  const pricing = calculatePricing(quantity);

  return (
    <div className="glass rounded-[2rem] p-6">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.22em] text-[rgba(31,47,29,0.56)]">
            Order details
          </p>
          <h3 className="mt-2 text-2xl font-semibold">{product.name}</h3>
        </div>
        <div className="rounded-full bg-[rgba(47,125,50,0.12)] px-4 py-2 text-sm font-semibold text-[var(--brand-strong)]">
          COD Available
        </div>
      </div>

      <div className="space-y-3 text-[15px]">
        <div className="flex items-center justify-between">
          <span className="text-[rgba(31,47,29,0.65)]">Regular price</span>
          <span className="line-through">{formatCurrency(product.originalPrice)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[rgba(31,47,29,0.65)]">Offer price</span>
          <span className="font-semibold">{formatCurrency(product.salePrice)} / kg</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[rgba(31,47,29,0.65)]">Selected quantity</span>
          <span className="font-semibold">
            {pricing.quantity} {product.unitLabel}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[rgba(31,47,29,0.65)]">Delivery fee</span>
          <span className="font-semibold">Free</span>
        </div>
        {pricing.comboApplied ? (
          <div className="rounded-2xl bg-[rgba(239,126,60,0.12)] px-4 py-3 text-sm font-medium text-[rgba(87,54,20,0.88)]">
            Special combo applied: 2 kg for {formatCurrency(product.comboPrice)}
          </div>
        ) : null}
        <div className="flex items-center justify-between rounded-2xl bg-[rgba(47,125,50,0.08)] px-4 py-4 text-lg font-semibold">
          <span>Total</span>
          <span>{formatCurrency(pricing.total)}</span>
        </div>
      </div>
    </div>
  );
}
