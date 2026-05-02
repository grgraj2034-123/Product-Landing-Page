import { google } from "googleapis";
import type { OrderRecord } from "@/lib/order";

const sheetHeaders = [
  "Order ID",
  "Date & Time",
  "Customer Name",
  "Phone Number",
  "Email Address",
  "Exact Location",
  "Product Name",
  "Quantity",
  "Price Per Piece",
  "Total Price",
  "Payment Method",
  "Order Status",
  "Notes",
];

function getGoogleConfig() {
  const spreadsheetId = process.env.GOOGLE_SHEET_ID;
  const tabName = process.env.GOOGLE_SHEET_TAB_NAME;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!spreadsheetId || !tabName || !clientEmail || !privateKey) {
    throw new Error(
      "Google Sheets credentials are missing. Add GOOGLE_SHEET_ID, GOOGLE_SHEET_TAB_NAME, GOOGLE_SERVICE_ACCOUNT_EMAIL, and GOOGLE_PRIVATE_KEY.",
    );
  }

  return { spreadsheetId, tabName, clientEmail, privateKey };
}

function sheetRange(tabName: string, cells: string) {
  const safeTabName = `'${tabName.replace(/'/g, "''")}'`;
  return `${safeTabName}!${cells}`;
}

async function getSheetsClient() {
  const { clientEmail, privateKey } = getGoogleConfig();

  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: clientEmail,
      private_key: privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

async function resolveTabName() {
  const { spreadsheetId, tabName } = getGoogleConfig();
  const sheets = await getSheetsClient();
  const metadata = await sheets.spreadsheets.get({
    spreadsheetId,
    fields: "sheets.properties.title",
  });

  const titles =
    metadata.data.sheets
      ?.map((sheet) => sheet.properties?.title)
      .filter((title): title is string => Boolean(title)) ?? [];

  if (titles.includes(tabName)) {
    return { sheets, resolvedTabName: tabName };
  }

  const fallbackTitle = titles[0];
  if (!fallbackTitle) {
    throw new Error("No worksheet tabs were found in the connected spreadsheet.");
  }

  console.warn(
    `Configured sheet tab "${tabName}" was not found. Falling back to "${fallbackTitle}".`,
  );

  return { sheets, resolvedTabName: fallbackTitle };
}

export async function ensureSheetHeaders() {
  const { spreadsheetId } = getGoogleConfig();
  const { sheets, resolvedTabName } = await resolveTabName();

  const existing = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: sheetRange(resolvedTabName, "A1:M1"),
  });

  const firstRow = existing.data.values?.[0] ?? [];
  if (firstRow.length === sheetHeaders.length) {
    return;
  }

  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: sheetRange(resolvedTabName, "A1:M1"),
    valueInputOption: "RAW",
    requestBody: {
      values: [sheetHeaders],
    },
  });
}

export async function appendOrderToSheet(order: OrderRecord) {
  const { spreadsheetId } = getGoogleConfig();
  const { sheets, resolvedTabName } = await resolveTabName();

  await ensureSheetHeaders();

  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: sheetRange(resolvedTabName, "A:M"),
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          order.orderId,
          order.dateTime,
          order.customerName,
          order.phoneNumber,
          order.emailAddress,
          order.exactLocation,
          order.productName,
          order.quantity,
          order.pricePerPiece,
          order.totalPrice,
          order.paymentMethod,
          order.orderStatus,
          order.notes ?? "",
        ],
      ],
    },
  });
}
