"use client";

import Image from "next/image";
import { useState } from "react";
import { CtaLink } from "@/components/cta-link";
import { FaqList } from "@/components/faq-list";
import { OrderSummaryCard } from "@/components/order-summary-card";
import { ProductCarousel } from "@/components/product-carousel";
import { calculatePricing, product, quantityOptions } from "@/lib/product";
import { formatCurrency } from "@/lib/order";

export default function HomePage() {
  const [quantity, setQuantity] = useState(1);
  const pricing = calculatePricing(quantity);

  return (
    <main className="pb-16">
      <section className="shell section-space">
        <div className="glass overflow-hidden rounded-[2.5rem] p-6 md:p-10">
          <div className="mb-8 flex flex-col gap-5 border-b border-white/50 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="rounded-[1.5rem] bg-white/70 p-3 shadow-[0_16px_28px_rgba(58,91,38,0.12)]">
                <Image
                  src="/images/logo-apple.png"
                  alt={product.brandName}
                  width={280}
                  height={90}
                  className="h-auto w-[180px] object-contain sm:w-[220px]"
                  priority
                />
              </div>
              <div className="hidden text-sm uppercase tracking-[0.24em] text-[rgba(31,47,29,0.56)] md:block">
                Freshly packed daily
              </div>
            </div>

            <CtaLink quantity={quantity} label="Order Now" className="cta-primary" />
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative z-10">
            <div className="badge">Fresh natural green with tropical energy</div>
            <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-[-0.04em] text-balance md:text-7xl">
              {product.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-medium text-[rgba(31,47,29,0.8)]">
              {product.subheadline}
            </p>
            <p className="section-copy mt-5 max-w-2xl text-lg">
              {product.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <CtaLink quantity={quantity} label="Purchase Now" className="cta-primary" />
              <CtaLink quantity={quantity} label="Order Now" className="cta-secondary" />
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {product.trustPoints.map((point) => (
                <div
                  key={point}
                  className="rounded-2xl border border-white/50 bg-white/55 px-4 py-3 text-sm font-semibold text-[rgba(31,47,29,0.82)]"
                >
                  {point}
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(220,238,201,0.68),rgba(255,255,255,0.18))] p-4">
            <div className="absolute -right-8 top-10 h-32 w-32 rounded-full bg-[rgba(239,126,60,0.18)] blur-3xl" />
            <div className="absolute -left-6 bottom-8 h-40 w-40 rounded-full bg-[rgba(47,125,50,0.16)] blur-3xl" />
            <Image
              src={product.images[0]}
              alt={product.name}
              width={720}
              height={720}
              className="relative z-10 h-auto w-full max-w-[460px] object-contain drop-shadow-[0_30px_40px_rgba(31,47,29,0.18)]"
              priority
            />
          </div>
        </div>
        </div>
      </section>

      <section className="shell section-space pt-4">
        <div className="mb-10 max-w-3xl">
          <p className="badge">Product showcase</p>
          <h2 className="section-title mt-5">See every fresh angle before you order</h2>
          <p className="section-copy mt-5 text-lg">
            Browse the gallery, choose your quantity, and lock in your cash on delivery order in a few taps.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <ProductCarousel images={product.images} alt={product.name} />

          <div className="space-y-6">
            <div className="glass rounded-[2rem] p-7">
              <p className="text-sm uppercase tracking-[0.24em] text-[rgba(31,47,29,0.52)]">
                {product.brandName}
              </p>
              <h3 className="mt-3 text-4xl font-black tracking-[-0.04em]">
                {product.name}
              </h3>
              <p className="section-copy mt-4 text-base">{product.description}</p>

              <div className="mt-6 flex flex-wrap items-end gap-4">
                <div>
                  <div className="text-sm text-[rgba(31,47,29,0.56)]">Offer Price</div>
                  <div className="text-4xl font-black text-[var(--brand)]">
                    {formatCurrency(product.salePrice)}
                    <span className="text-lg font-semibold text-[rgba(31,47,29,0.64)]">
                      {" "}
                      / {product.unitLabel}
                    </span>
                  </div>
                </div>
                <div className="rounded-full bg-[rgba(239,126,60,0.13)] px-4 py-2 text-sm font-semibold text-[rgba(100,58,19,0.9)]">
                  Regular {formatCurrency(product.originalPrice)} / kg
                </div>
                <div className="rounded-full bg-[rgba(47,125,50,0.12)] px-4 py-2 text-sm font-semibold text-[var(--brand-strong)]">
                  2 kg combo for {formatCurrency(product.comboPrice)}
                </div>
              </div>

              <div className="mt-7">
                <label className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-[rgba(31,47,29,0.56)]">
                  Select Quantity
                </label>
                <div className="flex flex-wrap gap-3">
                  {quantityOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setQuantity(option)}
                      className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                        quantity === option
                          ? "bg-[var(--brand)] text-white shadow-lg"
                          : "bg-white/70 text-[var(--brand-strong)]"
                      }`}
                    >
                      {option} kg
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {product.benefits.slice(0, 4).map((benefit) => (
                  <div
                    key={benefit}
                    className="rounded-[1.5rem] border border-white/60 bg-white/58 px-4 py-4 text-sm leading-6 text-[rgba(31,47,29,0.8)]"
                  >
                    {benefit}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-4">
                <CtaLink quantity={quantity} label="Purchase Now" className="cta-primary" />
                <CtaLink quantity={quantity} label="Order Now" className="cta-secondary" />
                <CtaLink
                  quantity={quantity}
                  label="Buy Now"
                  className="inline-flex items-center justify-center rounded-full border border-[rgba(47,125,50,0.18)] bg-transparent px-6 py-4 font-bold text-[var(--brand-strong)]"
                />
              </div>
            </div>

            <OrderSummaryCard quantity={pricing.quantity} />
          </div>
        </div>
      </section>

      <section className="shell section-space">
        <div className="mb-10 max-w-3xl">
          <p className="badge">Why buy this product</p>
          <h2 className="section-title mt-5">Every order is built around freshness and health</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {product.benefits.map((benefit, index) => (
            <div key={benefit} className="glass rounded-[2rem] p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(47,125,50,0.14)] text-lg font-black text-[var(--brand)]">
                0{index + 1}
              </div>
              <p className="text-base leading-7 text-[rgba(31,47,29,0.78)]">{benefit}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <CtaLink quantity={quantity} label="Order Now" className="cta-primary" />
        </div>
      </section>

      <section className="shell section-space">
        <div className="mb-10 max-w-3xl">
          <p className="badge">Testimonials</p>
          <h2 className="section-title mt-5">Trusted by buyers who care about quality</h2>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {product.testimonials.map((item) => (
            <div key={item.quote} className="glass rounded-[2rem] p-6">
              <div className="mb-5 text-4xl leading-none text-[var(--accent)]">“</div>
              <p className="text-base leading-7 text-[rgba(31,47,29,0.8)]">{item.quote}</p>
              <div className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-[rgba(31,47,29,0.54)]">
                {item.author}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-space">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="badge">FAQ</p>
            <h2 className="section-title mt-5">Everything people usually ask before ordering</h2>
            <p className="section-copy mt-5 text-lg">
              Clear answers help remove hesitation, build trust, and make ordering simple.
            </p>
            <div className="mt-8">
              <CtaLink quantity={quantity} label="Purchase Now" className="cta-primary" />
            </div>
          </div>
          <FaqList items={product.faqs} />
        </div>
      </section>

      <section className="shell section-space pt-0">
        <div className="glass rounded-[2.5rem] px-6 py-10 text-center md:px-10">
          <p className="badge">Final call to action</p>
          <h2 className="section-title mt-5">Bring home the taste of real freshness today</h2>
          <p className="section-copy mx-auto mt-5 max-w-2xl text-lg">
            Choose your quantity, enjoy the special offer, and place your cash on delivery order in under a minute.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CtaLink quantity={quantity} label="Purchase Now" className="cta-primary" />
            <CtaLink quantity={quantity} label="Order Now" className="cta-secondary" />
            <CtaLink
              quantity={quantity}
              label="Buy Now"
              className="inline-flex items-center justify-center rounded-full border border-[rgba(47,125,50,0.18)] bg-white/70 px-6 py-4 font-bold text-[var(--brand-strong)]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
