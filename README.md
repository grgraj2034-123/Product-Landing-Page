# Fresh Apple COD Funnel

A complete Cash On Delivery product funnel built with Next.js App Router and Tailwind CSS.

Routes:

- `/` Product landing page
- `/checkout` Checkout page
- `/thank-you` Thank you page
- `/api/order` Secure order submission API

## Recommended Tech Stack

- Next.js App Router for the full frontend and backend route handling
- Tailwind CSS for responsive styling
- Google Sheets API for order storage
- Nodemailer with SMTP for Gmail-compatible email delivery
- Zod for order validation

## How the Order Flow Works

1. A customer selects quantity on the landing page.
2. The CTA button sends product name, quantity, price per piece, total price, and notes to `/checkout` through query parameters.
3. The checkout page auto-fills the product summary and collects customer details.
4. When the customer clicks `Order Now`, the frontend sends a `POST` request to `/api/order`.
5. The API validates the payload, creates an order ID, timestamps it, stores it in Google Sheets, sends the business email, sends the customer confirmation email, then returns success.
6. After success, the customer is redirected to `/thank-you`.

## How Google Spreadsheet Integration Works

The app uses a Google service account. The backend authenticates server-side and appends each order to the configured sheet tab. It also ensures the header row exists.

Expected columns:

- Order ID
- Date & Time
- Customer Name
- Phone Number
- Email Address
- Exact Location
- Product Name
- Quantity
- Price Per Piece
- Total Price
- Payment Method
- Order Status
- Notes

Supported order statuses for your spreadsheet workflow:

- New Order
- Order Confirmed
- Order Ongoing
- Delivered
- Cancelled

## How Email Notifications Work

The app uses SMTP credentials from environment variables.

- Email 1 goes to `BUSINESS_EMAIL` with complete order details
- Email 2 goes to the customer with an order received confirmation

Both emails are HTML-based, mobile-friendly, and sent only after the order is accepted by the backend.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values.

```bash
cp .env.example .env.local
```

Required variables:

```env
NEXT_PUBLIC_SITE_URL=
BUSINESS_EMAIL=
EMAIL_FROM=
BRAND_NAME=

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=
```

Notes:

- `BUSINESS_EMAIL` is where you want to receive order notifications
- `EMAIL_FROM` is the sender and reply-to email customers will see
- `GOOGLE_PRIVATE_KEY` should keep line breaks escaped as `\n` inside the `.env.local` file
- `EMAIL_SERVICE_API_KEY` is included for future alternative email providers, but this project currently uses SMTP
- `FRONTEND_URL` should match your deployed domain, such as `https://your-site.vercel.app`

## Google Sheets Setup Instructions

### 1. Create the spreadsheet

Create a Google Sheet and keep one tab ready for orders.

### 2. Set the sheet tab name

Use the tab name:

- `Apple order`

Or change `GOOGLE_SHEET_TAB_NAME` later if you rename it.

### 3. Add the correct column names

Add this exact header row to row 1, or let the app create it:

```text
Order ID | Date & Time | Customer Name | Phone Number | Email Address | Exact Location | Product Name | Quantity | Price Per Piece | Total Price | Payment Method | Order Status | Notes
```

### 4. Add filters in Google Sheets

1. Select the full header row.
2. Open `Data`.
3. Click `Create a filter`.

### 5. Add dropdown options for Order Status

1. Select the `Order Status` column.
2. Open `Data`.
3. Choose `Data validation`.
4. Add these dropdown values:
   - `New Order`
   - `Order Confirmed`
   - `Order Ongoing`
   - `Delivered`
   - `Cancelled`

### 6. Get the Google Sheet ID

Open the spreadsheet in your browser. The sheet ID is the long value in the URL:

```text
https://docs.google.com/spreadsheets/d/SHEET_ID/edit#gid=0
```

### 7. Create a Google service account

1. Open [Google Cloud Console](https://console.cloud.google.com/).
2. Create or select a project.
3. Enable the Google Sheets API.
4. Create a service account.
5. Generate a JSON key.
6. Copy the service account email into `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
7. Copy the private key into `GOOGLE_PRIVATE_KEY`.

### 8. Share the Google Sheet with the service account

Share the sheet with the service account email exactly like a normal Gmail collaborator, giving it Editor access.

## Local Development

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open:

- `http://localhost:3000`

## How to Test If Order Submission Is Successful

### Frontend test

1. Open the landing page.
2. Select a quantity.
3. Click a CTA button.
4. Fill in the checkout form.
5. Submit the order.

Expected result:

- The button shows `Submitting Order...`
- Duplicate submission is prevented
- The order goes into the Google Sheet
- The business email arrives in your Gmail
- The customer confirmation email arrives in the customer inbox
- The user is redirected to `/thank-you`

### API test with curl

```bash
curl -X POST http://localhost:3000/api/order \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test Buyer",
    "phoneNumber": "9800000000",
    "emailAddress": "buyer@example.com",
    "exactLocation": "Kathmandu",
    "productName": "Apple",
    "quantity": 2,
    "pricePerPiece": 299,
    "totalPrice": 449,
    "notes": "2 kg combo offer applied"
  }'
```

### If something fails

- Check the terminal logs for the exact backend error
- Verify your sheet ID, tab name, service account email, and private key
- Verify SMTP host, port, user, and password
- Make sure the Google Sheet is shared with the service account email

## Deploying on Vercel

1. Push the project to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. Add all variables from `.env.example` into the Vercel project settings.
4. Set `FRONTEND_URL` and `NEXT_PUBLIC_SITE_URL` to your live domain.
5. Deploy.

The Next.js API route `/api/order` runs server-side on Vercel, so your Google and SMTP credentials stay private.

## Editing Product Content Later

Main product copy, prices, gallery images, benefits, testimonials, and FAQs are stored in:

- `lib/product.ts`

Backend order logic is in:

- `app/api/order/route.ts`
- `lib/google-sheets.ts`
- `lib/email.ts`
