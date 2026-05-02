import nodemailer from "nodemailer";
import type { OrderRecord } from "@/lib/order";
import { formatCurrency } from "@/lib/order";

function emailLayout(title: string, body: string, brandName: string) {
  return `
    <div style="margin:0;padding:24px;background:#f5f4ed;font-family:Arial,Helvetica,sans-serif;color:#20301e;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #e7ebdd;">
        <tr>
          <td style="padding:24px 32px;background:linear-gradient(135deg,#2f7d32,#6cb14a);color:#ffffff;">
            <div style="font-size:13px;letter-spacing:1.6px;text-transform:uppercase;opacity:0.88;">${brandName}</div>
            <h1 style="margin:10px 0 0;font-size:30px;line-height:1.2;">${title}</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;">
            ${body}
          </td>
        </tr>
      </table>
    </div>
  `;
}

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #edf1e5;color:#556452;width:42%;font-size:14px;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #edf1e5;color:#20301e;font-size:14px;font-weight:600;">${value}</td>
    </tr>
  `;
}

function businessEmailHtml(order: OrderRecord, brandName: string) {
  const body = `
    <p style="margin:0 0 18px;font-size:16px;line-height:1.7;color:#52634d;">A new product order has been received. Please review the details below and call the customer soon to confirm this order.</p>
    <div style="margin:0 0 22px;padding:18px;border-radius:18px;background:#f3f8ea;border:1px solid #d7e6c5;">
      <div style="font-size:13px;color:#4e6245;text-transform:uppercase;letter-spacing:1.4px;">Order Summary</div>
      <div style="margin-top:10px;font-size:24px;font-weight:700;color:#20301e;">${order.orderId}</div>
      <div style="margin-top:6px;font-size:14px;color:#5e6d59;">${order.dateTime}</div>
      <div style="margin-top:12px;display:inline-block;padding:7px 12px;border-radius:999px;background:#fff4cf;color:#6d5200;font-size:13px;font-weight:700;">${order.orderStatus}</div>
    </div>
    <h2 style="margin:0 0 10px;font-size:18px;color:#20301e;">Customer Details</h2>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
      ${detailRow("Customer Name", order.customerName)}
      ${detailRow("Phone Number", order.phoneNumber)}
      ${detailRow("Email Address", order.emailAddress)}
      ${detailRow("Exact Location", order.exactLocation)}
    </table>
    <h2 style="margin:0 0 10px;font-size:18px;color:#20301e;">Product Details</h2>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
      ${detailRow("Product Name", order.productName)}
      ${detailRow("Quantity", String(order.quantity))}
      ${detailRow("Price Per Piece", formatCurrency(order.pricePerPiece))}
      ${detailRow("Total Price", formatCurrency(order.totalPrice))}
    </table>
    <h2 style="margin:0 0 10px;font-size:18px;color:#20301e;">Payment Details</h2>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
      ${detailRow("Payment Method", order.paymentMethod)}
      ${detailRow("Order Status", order.orderStatus)}
      ${detailRow("Notes", order.notes || "-")}
    </table>
  `;

  return emailLayout("Order received", body, brandName);
}

function customerEmailHtml(
  order: OrderRecord,
  brandName: string,
  replyToEmail: string,
) {
  const body = `
    <p style="margin:0 0 18px;font-size:16px;line-height:1.7;color:#52634d;">Hi ${order.customerName},</p>
    <p style="margin:0 0 18px;font-size:16px;line-height:1.7;color:#52634d;">Thank you for your order. We have received your order successfully.</p>
    <div style="margin:0 0 24px;padding:18px;border-radius:18px;background:#fffaf2;border:1px solid #f0dec2;">
      <div style="font-size:13px;color:#6a5b48;text-transform:uppercase;letter-spacing:1.4px;">Order ID</div>
      <div style="margin-top:8px;font-size:24px;font-weight:700;color:#20301e;">${order.orderId}</div>
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:24px;">
      ${detailRow("Product", order.productName)}
      ${detailRow("Quantity", String(order.quantity))}
      ${detailRow("Total Price", formatCurrency(order.totalPrice))}
      ${detailRow("Payment Method", order.paymentMethod)}
    </table>
    <div style="padding:18px;border-radius:18px;background:#eff8e6;border:1px solid #d7e9c8;font-size:15px;line-height:1.7;color:#31412d;">
      Our sales representative will call you soon to confirm your order.
    </div>
    <p style="margin:24px 0 8px;font-size:15px;color:#52634d;">If you need support, simply reply to this email or contact us at ${replyToEmail}.</p>
    <p style="margin:0;font-size:15px;color:#52634d;">Thank you,<br />${brandName}</p>
  `;

  return emailLayout("Your order has been received", body, brandName);
}

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    throw new Error(
      "SMTP credentials are missing. Add SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.",
    );
  }

  return nodemailer.createTransport({
    host,
    port: Number(port),
    secure: Number(port) === 465,
    auth: {
      user,
      pass,
    },
  });
}

export async function sendOrderEmails(order: OrderRecord) {
  const businessEmail = process.env.BUSINESS_EMAIL;
  const fromEmail = process.env.EMAIL_FROM;
  const brandName = process.env.BRAND_NAME || "Fresh Apple";

  if (!businessEmail || !fromEmail) {
    throw new Error(
      "Email sender settings are missing. Add BUSINESS_EMAIL and EMAIL_FROM.",
    );
  }

  const transporter = getTransport();

  await transporter.sendMail({
    from: `${brandName} <${fromEmail}>`,
    to: businessEmail,
    replyTo: fromEmail,
    subject: `New Product Order Received - ${order.orderId}`,
    html: businessEmailHtml(order, brandName),
  });

  await transporter.sendMail({
    from: `${brandName} <${fromEmail}>`,
    to: order.emailAddress,
    replyTo: fromEmail,
    subject: `Your Order Has Been Received - ${brandName}`,
    html: customerEmailHtml(order, brandName, fromEmail),
  });
}
