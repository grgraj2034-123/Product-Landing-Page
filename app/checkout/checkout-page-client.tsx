"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { product } from "@/lib/product";
import { formatCurrency } from "@/lib/order";

type FormState = {
  customerName: string;
  phoneNumber: string;
  emailAddress: string;
  exactLocation: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>> & {
  form?: string;
};

export type CheckoutSummary = {
  productName: string;
  quantity: number;
  pricePerPiece: number;
  total: number;
  notes: string;
};

export default function CheckoutPageClient({
  summary,
}: {
  summary: CheckoutSummary;
}) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>({
    customerName: "",
    phoneNumber: "",
    emailAddress: "",
    exactLocation: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const nextErrors: FieldErrors = {};

    if (!form.customerName.trim()) nextErrors.customerName = "Full name is required.";
    if (!form.phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required.";
    if (!form.emailAddress.trim()) {
      nextErrors.emailAddress = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.emailAddress)) {
      nextErrors.emailAddress = "Please enter a valid email address.";
    }
    if (!form.exactLocation.trim()) nextErrors.exactLocation = "Exact location is required.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          productName: summary.productName,
          quantity: summary.quantity,
          pricePerPiece: summary.pricePerPiece,
          totalPrice: summary.total,
          notes: summary.notes,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        message?: string;
        orderId?: string;
      };

      if (!response.ok || !payload.success) {
        setErrors({
          form:
            payload.message ||
            "We could not submit your order right now. Please try again.",
        });
        setSubmitting(false);
        return;
      }

      const nextSearch = new URLSearchParams({
        orderId: payload.orderId || "",
        product: summary.productName,
        quantity: String(summary.quantity),
        total: String(summary.total),
      });

      router.push(`/thank-you?${nextSearch.toString()}`);
    } catch {
      setErrors({
        form: "A network error occurred while submitting your order.",
      });
      setSubmitting(false);
    }
  }

  return (
    <main className="shell section-space">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.88fr]">
        <section className="glass rounded-[2.5rem] p-6 md:p-8">
          <div className="badge">Checkout</div>
          <h1 className="mt-5 text-4xl font-black tracking-[-0.04em]">
            Complete your Cash On Delivery order
          </h1>
          <p className="section-copy mt-4 text-lg">
            Fill in your details below. Product name, quantity, and pricing have already been prepared for you.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="mb-2 block text-sm font-semibold">Full Name</label>
              <input
                value={form.customerName}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    customerName: event.target.value,
                  }))
                }
                className="w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3 outline-none focus:border-[var(--brand)]"
                placeholder="Enter your full name"
              />
              {errors.customerName ? (
                <p className="mt-2 text-sm text-red-600">{errors.customerName}</p>
              ) : null}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Phone Number</label>
                <input
                  value={form.phoneNumber}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      phoneNumber: event.target.value,
                    }))
                  }
                  className="w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3 outline-none focus:border-[var(--brand)]"
                  placeholder="Enter your phone number"
                />
                {errors.phoneNumber ? (
                  <p className="mt-2 text-sm text-red-600">{errors.phoneNumber}</p>
                ) : null}
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Email Address</label>
                <input
                  type="email"
                  value={form.emailAddress}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      emailAddress: event.target.value,
                    }))
                  }
                  className="w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3 outline-none focus:border-[var(--brand)]"
                  placeholder="Enter your email address"
                />
                {errors.emailAddress ? (
                  <p className="mt-2 text-sm text-red-600">{errors.emailAddress}</p>
                ) : null}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">Exact Location</label>
              <textarea
                value={form.exactLocation}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    exactLocation: event.target.value,
                  }))
                }
                className="min-h-32 w-full rounded-2xl border border-[var(--line)] bg-white/80 px-4 py-3 outline-none focus:border-[var(--brand)]"
                placeholder="Kindly share your exact location"
              />
              {errors.exactLocation ? (
                <p className="mt-2 text-sm text-red-600">{errors.exactLocation}</p>
              ) : null}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold">Product Name</label>
                <input
                  value={summary.productName}
                  disabled
                  className="w-full rounded-2xl border border-[var(--line)] bg-[rgba(47,125,50,0.08)] px-4 py-3 text-[rgba(31,47,29,0.8)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Quantity</label>
                <input
                  value={`${summary.quantity} kg`}
                  disabled
                  className="w-full rounded-2xl border border-[var(--line)] bg-[rgba(47,125,50,0.08)] px-4 py-3 text-[rgba(31,47,29,0.8)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Price Per Piece</label>
                <input
                  value={formatCurrency(summary.pricePerPiece)}
                  disabled
                  className="w-full rounded-2xl border border-[var(--line)] bg-[rgba(47,125,50,0.08)] px-4 py-3 text-[rgba(31,47,29,0.8)]"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Total Price</label>
                <input
                  value={formatCurrency(summary.total)}
                  disabled
                  className="w-full rounded-2xl border border-[var(--line)] bg-[rgba(47,125,50,0.08)] px-4 py-3 text-[rgba(31,47,29,0.8)]"
                />
              </div>
            </div>

            {errors.form ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {errors.form}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="cta-primary w-full border-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Submitting Order..." : "Order Now"}
            </button>
          </form>
        </section>

        <aside className="space-y-6">
          <div className="glass rounded-[2.5rem] p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[rgba(31,47,29,0.55)]">
              Order Summary
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em]">
              {summary.productName}
            </h2>
            <div className="mt-6 space-y-4 text-[15px]">
              <div className="flex items-center justify-between">
                <span className="text-[rgba(31,47,29,0.65)]">Quantity</span>
                <span className="font-semibold">{summary.quantity} kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[rgba(31,47,29,0.65)]">Price Per Piece</span>
                <span className="font-semibold">
                  {formatCurrency(summary.pricePerPiece)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[rgba(31,47,29,0.65)]">Delivery Fee</span>
                <span className="font-semibold">Free</span>
              </div>
              {summary.notes ? (
                <div className="rounded-2xl bg-[rgba(239,126,60,0.12)] px-4 py-3 text-sm font-medium text-[rgba(87,54,20,0.88)]">
                  {summary.notes}
                </div>
              ) : null}
              <div className="flex items-center justify-between rounded-2xl bg-[rgba(47,125,50,0.08)] px-4 py-4 text-lg font-semibold">
                <span>Total Price</span>
                <span>{formatCurrency(summary.total)}</span>
              </div>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-6 md:p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-[rgba(31,47,29,0.55)]">
              Need to change quantity?
            </p>
            <p className="section-copy mt-3">
              Go back to the landing page and select a different quantity before placing the order.
            </p>
            <Link href="/" className="cta-secondary mt-5">
              Back to Home
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
