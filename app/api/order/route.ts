import { NextRequest, NextResponse } from "next/server";
import { appendOrderToSheet } from "@/lib/google-sheets";
import { sendOrderEmails } from "@/lib/email";
import {
  formatDateTime,
  generateOrderId,
  orderSchema,
  type OrderRecord,
} from "@/lib/order";

export async function POST(request: NextRequest) {
  try {
    const allowedOrigin = process.env.FRONTEND_URL;
    const origin = request.headers.get("origin");

    if (allowedOrigin && origin && origin !== allowedOrigin) {
      return NextResponse.json(
        {
          success: false,
          message: "This request origin is not allowed.",
        },
        { status: 403 },
      );
    }

    const json = await request.json();
    const parsed = orderSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues[0]?.message || "Invalid order data.",
          errors: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const order: OrderRecord = {
      ...parsed.data,
      orderId: generateOrderId(),
      dateTime: formatDateTime(),
      orderStatus: "New Order",
      paymentMethod: "Cash On Delivery",
    };

    await appendOrderToSheet(order);
    await sendOrderEmails(order);

    return NextResponse.json({
      success: true,
      message: "Order submitted successfully.",
      orderId: order.orderId,
    });
  } catch (error) {
    console.error("Order submission failed:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Order submission failed. Please try again.",
      },
      { status: 500 },
    );
  }
}
