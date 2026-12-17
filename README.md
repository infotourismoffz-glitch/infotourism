# Aurel Motoring Co.

Premium car-hire and travel booking platform. This repository is organized as a React customer app and a TypeScript/Express API backed by MongoDB.

## Project structure

```text
frontend/
  src/
    components/home/     Homepage booking search and fleet
    components/layout/   Site navigation and footer
    content/             Editorial homepage content
    services/            API clients
    types/               Shared frontend types
backend/
  src/
    config/              Database connection
    controllers/         Request handlers
    middleware/          Error handling and async wrapper
    models/              Mongoose schemas
    routes/              REST API routes
```

## Current foundation

- Responsive customer homepage with mobile navigation, service highlights, booking enquiries, and customer reviews stored in MongoDB.
- The banner offers 5-, 7-, 14-, and 25-seat selectors. Selecting 5 or 7 seats shows per-kilometre rates; 14- and 25-seat selections link to WhatsApp for availability and pricing. Rental Cars offers 5- and 7-seat options with a WhatsApp booking action; rental details are confirmed by enquiry.
- Booking search collects trip details and submits an enquiry; it does not guarantee live availability.
- `POST /api/bookings` validates customer and journey details, generates a unique booking reference, and stores the request as **Pending**. It does not confirm availability, price, or the reservation.
- Vehicle registration numbers are excluded from public car responses.
- Express security headers, CORS allow-list, JSON body limit, booking-request rate limit, input validation, and centralized errors are configured.

Authentication, admin operations, customer booking history, calendar conflict checks, payment, notification delivery, image uploads, and the remaining content pages are follow-on modules; they are not represented as implemented in this foundation.

## Requirements

- Node.js 20.19+ (Vite 8 requirement)
- npm
- MongoDB Atlas database or a reachable MongoDB instance

## Local development

1. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` to your own database connection string. Never commit `.env`.
2. Optionally copy `frontend/.env.example` to `frontend/.env.local`; set `VITE_API_URL` only when your API has a separate origin. The WhatsApp links use the published contact number by default; set `VITE_WHATSAPP_NUMBER` (digits only) only to override it.
3. Install and start the API:

   ```powershell
   cd backend
   npm install
   npm run dev
   ```

4. In a second terminal, install and start the customer app:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

The Vite development server proxies `/api` requests to `http://localhost:4000`. The app uses the database's car records; an empty collection intentionally renders an empty-fleet message.

## API foundation

- `GET /api/health`
- `GET /api/cars?category=&fuelType=&minSeats=&maxPrice=&availability=&limit=`
- `GET /api/cars/:id`
- `POST /api/bookings`
- `GET /api/reviews`
- `POST /api/reviews`

Customer reviews are published on the homepage immediately after submission. Visitors can open the separate `/write-review` page from the homepage to submit a review. Review submissions are limited to five per IP address per 15 minutes.

Booking request body:

```json
{
  "fullName": "Customer Name",
  "mobileNumber": "+911234567890",
  "email": "customer@example.com",
  "tripType": "Outstation",
  "pickupLocation": "New Delhi",
  "dropLocation": "Jaipur",
  "pickupDate": "2030-01-15T00:00:00.000Z",
  "pickupTime": "09:00",
  "vehicleCategory": "SUV",
  "additionalRequirements": "Two pieces of luggage"
}
```

The API returns a booking reference and `Pending` status. Confirmations must only be sent after staff verify vehicle availability and trip pricing.

## Production deployment

- Build the frontend with `cd frontend; npm run build`; deploy `frontend/dist` to a static hosting provider and configure its SPA fallback.
- For Vercel, keep the frontend project root set to `frontend`; `frontend/vercel.json` rewrites direct page requests to the React app.
- Build and start the API with `cd backend; npm run build; npm start` on a Node.js host.
- Set `MONGO_URI`, `CLIENT_ORIGIN`, and `PORT` as server environment variables. Keep database credentials and signing secrets server-side.
- Configure the API host's TLS, logs, backups, and monitoring. Set `CLIENT_ORIGIN` to the exact deployed frontend origin.
- Serve the API and frontend on HTTPS. Configure the frontend `VITE_API_URL` only when the API is on a different origin; otherwise use the same-origin `/api` path.
- Replace the sample Aurel brand, email, social profile, destination imagery, and editorial copy with the operator's approved production details. Set `VITE_WHATSAPP_NUMBER` (digits only, including country code) only to override the default WhatsApp contact number.
