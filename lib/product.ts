export type Testimonial = {
  quote: string;
  author: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const product = {
  name: "Apple",
  brandName: "Fresh Apple",
  headline: "Farm-Fresh Apples Delivered With Tropical Freshness",
  subheadline:
    "Crisp, juicy, naturally refreshing apples with cash on delivery and doorstep convenience.",
  description:
    "Fresh, Juicy Apples – Nature's Perfect Snack. Crisp, sweet, and naturally refreshing, our premium apples are handpicked to give you the perfect bite every time.",
  shortDescription:
    "Healthy, sweet apples packed with fiber, vitamins, and farm-fresh crunch.",
  heroDescription:
    "Grown in ideal conditions and carefully selected for quality, every apple brings rich sweetness, clean freshness, and feel-good nutrition to your day.",
  currency: "Rs.",
  originalPrice: 399,
  salePrice: 299,
  comboPrice: 449,
  unitLabel: "kg",
  deliveryFee: 0,
  trustPoints: [
    "Cash on Delivery available",
    "Fast delivery to your doorstep",
    "Friendly customer support",
    "Easy 1-minute order process",
  ],
  benefits: [
    "Rich in essential vitamins and antioxidants to support overall health.",
    "High dietary fiber helps support digestion and everyday gut comfort.",
    "May help support heart health and healthier cholesterol balance.",
    "Low-calorie, high-fiber fruit that helps keep you full longer.",
    "Vitamin C and antioxidants help strengthen immunity naturally.",
    "Nutrients support a brighter, healthier-looking skin routine.",
  ],
  testimonials: [
    {
      quote:
        "I was surprised by how fresh and crunchy the apples were! Definitely better than what I usually buy from the market.",
      author: "Happy Customer",
    },
    {
      quote:
        "These apples are so sweet and juicy. My whole family loves them, especially as a healthy snack.",
      author: "Family Buyer",
    },
    {
      quote:
        "Perfect quality and very fresh. I've already ordered again because the taste is really good!",
      author: "Repeat Customer",
    },
  ] satisfies Testimonial[],
  faqs: [
    {
      question: "Are your apples fresh?",
      answer:
        "Yes, our apples are handpicked and delivered fresh to ensure the best taste and quality.",
    },
    {
      question: "Are these apples organic?",
      answer:
        "Our apples are naturally grown with care. You can update this line later if you have organic certification.",
    },
    {
      question: "How should I store the apples?",
      answer:
        "For maximum freshness, store them in a cool, dry place or in the refrigerator.",
    },
    {
      question: "How long do the apples stay fresh?",
      answer:
        "When stored properly, apples can stay fresh for up to 1–2 weeks.",
    },
    {
      question: "Do you offer home delivery?",
      answer:
        "Yes, we provide fast and reliable delivery right to your doorstep.",
    },
    {
      question: "Can I return or replace if the quality is not good?",
      answer:
        "Yes, we offer a quality guarantee. If you're not satisfied, you can request a replacement.",
    },
    {
      question: "Are apples good for daily consumption?",
      answer:
        "Absolutely. Apples are a healthy snack rich in fiber, vitamins, and antioxidants, making them great for everyday eating.",
    },
  ] satisfies FaqItem[],
  images: [
    "/images/apple-1.png",
    "/images/apple-2.png",
    "/images/apple-3.png",
    "/images/apple-4.png",
  ],
  reels: [] as string[],
};

export const quantityOptions = [1, 2, 3, 4, 5];

export function calculatePricing(quantity: number) {
  const safeQuantity = Math.max(1, quantity);
  const comboApplied = safeQuantity === 2;
  const subtotal = comboApplied
    ? product.comboPrice
    : safeQuantity * product.salePrice;

  return {
    quantity: safeQuantity,
    pricePerPiece: product.salePrice,
    subtotal,
    total: subtotal + product.deliveryFee,
    comboApplied,
  };
}
