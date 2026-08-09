# nfc Card Store — updated

Simple Next.js nfc card store.

## Features
- nfc card price: 1,500 DA
- Wilaya-based delivery fees
- Cash on delivery
- Google Sheets order storage
- English / Arabic language switch
- Arabic RTL layout
- Light / dark theme
- Theme and language saved in localStorage
- Responsive mobile checkout
- Server-side validation of price and delivery fee
- No Tailwind dependency

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Google Sheets

1. Create a Google Sheet.
2. Extensions -> Apps Script.
3. Paste `google-apps-script/Code.gs`.
4. Deploy -> New deployment -> Web app.
5. Execute as: Me.
6. Who has access: Anyone.
7. Copy the `/exec` URL.
8. Copy `.env.local.example` to `.env.local`.
9. Set `GOOGLE_SHEETS_WEBHOOK_URL` to your Apps Script URL.
10. Restart Next.js.

## Delivery prices

Edit `lib/delivery.ts` and replace the example Wilaya fees with your real courier prices.

The server recalculates the delivery fee and card price, so the browser cannot simply change the total.

## Note

The site does not collect online card/payment information. Payment is Cash on Delivery.


## Clean install after deployment fixes

```bash
rm -rf node_modules .next package-lock.json
npm cache verify
npm install
npm run build
```

Set `GOOGLE_SHEETS_WEBHOOK_URL` in Vercel Environment Variables to the deployed Google Apps Script `/exec` URL.
