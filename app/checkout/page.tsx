import CheckoutPageClient, {
  type CheckoutSummary,
} from "@/app/checkout/checkout-page-client";
import { product } from "@/lib/product";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const summary: CheckoutSummary = {
    productName:
      typeof params.product === "string" ? params.product : product.name,
    quantity: Number(typeof params.quantity === "string" ? params.quantity : "1"),
    pricePerPiece: Number(
      typeof params.price === "string" ? params.price : String(product.salePrice),
    ),
    total: Number(
      typeof params.total === "string" ? params.total : String(product.salePrice),
    ),
    notes: typeof params.notes === "string" ? params.notes : "",
  };

  return <CheckoutPageClient summary={summary} />;
}
