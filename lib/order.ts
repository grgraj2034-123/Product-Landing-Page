import { z } from "zod";

export const orderSchema = z.object({
  customerName: z.string().trim().min(1, "Full name is required."),
  phoneNumber: z.string().trim().min(1, "Phone number is required."),
  emailAddress: z.email("Please enter a valid email address."),
  exactLocation: z.string().trim().min(1, "Exact location is required."),
  productName: z.string().trim().min(1, "Product name is required."),
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1."),
  pricePerPiece: z.coerce.number().positive("Price per piece must be valid."),
  totalPrice: z.coerce.number().positive("Total price must be valid."),
  notes: z.string().optional().default(""),
});

export type OrderInput = z.infer<typeof orderSchema>;

export type OrderRecord = OrderInput & {
  orderId: string;
  dateTime: string;
  orderStatus: "New Order";
  paymentMethod: "Cash On Delivery";
};

export function formatCurrency(value: number) {
  return `Rs. ${value.toFixed(2)}`;
}

export function generateOrderId() {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const random = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `FA-${date}-${random}`;
}

export function formatDateTime(date = new Date()) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}
