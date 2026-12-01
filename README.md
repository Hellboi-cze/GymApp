# GymApp – iPhone fitness PWA

React + TypeScript starter for GymApp. Includes a responsive dark UI, workout library, workout logging prototype, plan selection, nutrition dashboard, Open Food Facts search, progress view, coach UI, PWA manifest and Supabase schema.

## Run locally
1. Install Node.js 20+.
2. Extract the ZIP and open the project folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and add your Supabase project URL and anon key (optional for the local demo).
5. Run `npm run dev`.
6. Open the shown address in a browser.

Build for hosting:
```bash
npm run build
```
Upload the generated `dist/` folder to Vercel, Netlify or another static host.

## Add to iPhone
1. Deploy the app over HTTPS.
2. Open the deployed URL in Safari on iPhone.
3. Tap Share → Add to Home Screen.
4. Launch GymApp from the new home-screen icon.

## Supabase cloud setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to your hosting environment.
4. Implement Supabase Auth and CRUD synchronization before using real accounts. RLS policies are included in the schema.
5. The current UI deliberately runs in local demo mode until the account/sync layer is configured. Do not treat the presence of Supabase environment variables alone as completed cloud sync.

## AI coach setup
Deploy `supabase/functions/coach/index.ts` as an Edge Function and set `OPENAI_API_KEY` as a server secret. Connect the chat UI to that function with authenticated requests. Never expose an OpenAI API key in frontend code or a `VITE_` environment variable.

## Barcode and food data
Nutrition search uses Open Food Facts search API. Barcode scanning uses the browser BarcodeDetector where available. Browser support varies; for production iOS coverage, integrate ZXing (`@zxing/browser`) and add a camera permission flow. Product nutrition values are generally per 100 g and should be scaled by the user's entered portion size before logging. Current prototype adds the returned per-100g values as a demo entry; portion editor and exact barcode lookup are production tasks.

## Important implementation status
This is a functional front-end prototype, not a fully deployed production service. Local state persists in the browser. The following still need configuration/implementation: Supabase sign-in and cloud synchronization, AI Edge Function wiring, production barcode scanning fallback for iOS, portion-size calculation, real exercise animation assets, exercise history aggregation, and production-grade error/loading states. Demo charts, some recommendations, and example meals are illustrative.

## Security and privacy
- Enable and test RLS for every user-owned table.
- Validate ownership server-side.
- Keep provider secrets on the server.
- Ask for camera permission only when scanning.
- Provide data export and account deletion before public launch.
