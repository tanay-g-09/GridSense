# GridSense — Resume & Interview Preparation

---

## Resume Descriptions

### 1-Line Description
> AI-powered renewable energy intelligence platform that scores 25-cell geographic grids using Gemini 2.0 Flash and live weather APIs to guide solar, wind, and geothermal site selection.

### 2-Line Description
> Full-stack SaaS platform connecting homeowners seeking free solar installation with energy companies performing AI-driven site analysis. Built with React 18, Firebase, Gemini AI, and Open-Meteo — featuring role-based auth, PDF report export, and interactive Leaflet heatmaps.

---

## Resume Bullet Points

```
• Built GridSense, a React 18 + Firebase SaaS that uses Gemini 2.0 Flash to score
  25-cell geographic grids for renewable energy suitability across solar, wind, and
  geothermal dimensions — processing live Open-Meteo weather data per analysis run.

• Architected role-based access control (homeowner / company) using Firebase Auth +
  Firestore, with typed React Router guards and lazy-loaded page bundles that reduced
  initial JS bundle size by ~60%.

• Engineered a client-side PDF export pipeline (jsPDF + Stadia Maps satellite tiles)
  generating multi-page site reports with weather data, Gemini AI analysis, and a
  rendered 5×5 GPS-tagged score grid.

• Implemented a location comparison feature running parallel AI analyses across up to
  3 districts, aggregating scores and rendering bar-chart rankings with Framer Motion.

• Integrated 4 external APIs (Gemini, Open-Meteo, Nominatim, EmailJS) with a
  session-level weather cache reducing redundant fetches by 100% on repeated queries.

• Refactored authentication flow from 5 parallel boolean flags to a named phase state
  machine, eliminating impossible UI states and improving error recovery.
```

---

## LinkedIn Project Description

**GridSense — AI Renewable Energy Intelligence Platform**

GridSense is a full-stack SaaS I built to solve a real problem in renewable energy deployment: knowing *where* to build before committing to a site.

**For energy companies**, the platform scores a 5×5 geographic grid using Gemini 2.0 Flash + live Open-Meteo weather data — giving each cell a 0–100 score with risk label, ROI estimate, and expert analysis paragraph. Companies can compare up to 3 locations side-by-side and export a multi-page PDF report with satellite imagery.

**For homeowners**, it runs a rooftop AI analysis — predicting monthly solar generation, annual savings, payback period, and CO₂ offset — then connects them to the free installation programme.

**Technical highlights:**
- React 18 (lazy routes, Suspense), Vite 5, Tailwind CSS, Framer Motion
- Firebase Auth (Google OAuth) + Cloud Firestore
- Gemini 2.0 Flash with structured JSON output
- Open-Meteo (weather) + Nominatim (geocoding) — free, no key
- Client-side PDF generation with jsPDF + Stadia Maps satellite
- Interactive Leaflet heatmaps with cell-level detail popups

---

## GitHub Repository Description

> AI-powered renewable energy site intelligence. Gemini 2.0 Flash scores a 5×5 geographic grid using live Open-Meteo weather data — solar, wind & geothermal. Role-based auth (homeowner / company), Leaflet heatmaps, PDF export, location comparison. Built with React 18 + Firebase + Tailwind.

---

## Interview Preparation

---

### Architecture Explanation (2 minutes)

> "GridSense is a React 18 single-page application built on Vite, with Firebase handling authentication and database, and three external APIs for weather, geocoding, and AI.
>
> The routing layer uses React Router 6 with lazy-loaded page chunks — so each page only downloads when first visited, cutting the initial bundle by about 60%. I have three types of route guards: public routes, auth-required routes, and role-specific routes that redirect if the wrong role tries to access them.
>
> All Firebase operations — authentication, Firestore reads and writes — go through a single `services/firebase.js` module. Pages never import from the Firebase SDK directly. This means if I wanted to migrate to Supabase, I'd touch one file.
>
> The AI pipeline works like this: the user picks a location, we geocode it with Nominatim to get lat/lon, fetch 7-day weather from Open-Meteo, then send that weather data plus the location to Gemini 2.0 Flash with a prompt that asks it to score 25 grid cells as JSON. The results come back structured — score, risk, recommendation per cell — and we render them as a colour-coded heatmap on Leaflet."

---

### Design Decisions

**Q: Why client-side PDF instead of a backend?**
> "The simplest solution. jsPDF runs entirely in the browser — no Lambda, no Puppeteer, no server costs. The reports are moderately complex (satellite imagery, score grid, weather tables) but jsPDF handles them fine. The trade-off is file size control, but for a site analysis report that's not a concern."

**Q: Why Open-Meteo instead of OpenWeatherMap?**
> "Open-Meteo is completely free, no API key, no rate limits for reasonable use, and importantly it provides the specific variables I need — soil temperature at 6cm and 18cm depth for geothermal analysis. OpenWeatherMap's free tier doesn't include those. Open-Meteo also has a historical archive endpoint which I use for the 30-day trend view."

**Q: Why Gemini 2.0 Flash over GPT-4o?**
> "Two reasons: `responseMimeType: 'application/json'` in the Gemini API enforces structured output natively — the model *cannot* return non-JSON. With GPT-4o you rely on function calling or regex post-processing. Second, Flash is significantly cheaper per token than GPT-4o, which matters when you're scoring 25 cells per analysis."

**Q: Why a session-level cache for weather data?**
> "In the location comparison feature, a user might compare Mumbai vs Pune vs Nagpur for solar. Without caching, that's 3 Open-Meteo requests. But if the user already analysed Mumbai in single mode and then adds it to a comparison, it would hit the API again for identical data. The Map cache is keyed by `lat,lon,energyType` and lives for the session — simple and effective."

---

### Technical Challenges

**1. Structured AI output reliability**
> "Early in development, Gemini occasionally returned malformed JSON — extra commentary before the JSON object, or truncated responses for 25 cells. I solved this by: (a) using `responseMimeType: 'application/json'` which hard-constrains the model to JSON output, (b) setting `temperature: 0.2` for consistency, (c) adding a `.replace(/```json|```/gi, '').trim()` cleanup before `JSON.parse`, and (d) returning `null` on any parse failure and having the UI show a graceful error rather than crashing."

**2. Firebase demo mode**
> "The app needed to work without any environment variables for demos and portfolio showcasing. I created an `isFirebaseConfigured` boolean that checks all required env vars are present and not placeholder strings. Every Firebase call checks this flag first. The auth context initialises `loading` to `false` immediately if Firebase is unconfigured, so route guards never block. The UI shows a yellow banner explaining demo mode."

**3. PDF satellite imagery CORS**
> "Stadia Maps returns image data from a different origin. I couldn't embed the URL directly in jsPDF — I had to fetch the tile as a Blob, convert it to a base64 data URL via FileReader, then pass it to `doc.addImage`. I also wrapped this in try/catch so if the Stadia API key is missing or the fetch fails, the PDF is still generated — just without the satellite image."

---

### Interviewer Questions & Strong Answers

**Q: How does the 5×5 grid work geographically?**
> "Good question — Gemini doesn't literally place 25 cells on a map. I give it the weather data for the district centre and ask it to *simulate* micro-climate variation across a 5×5 grid. The prompt instructs it to vary scores realistically based on factors like elevation gradients, proximity to water bodies, and local shading patterns. The cells do get GPS coordinates — I calculate them by offsetting ±0.05° from the centre lat/lon in a 5×5 pattern. So the map markers are geographically real; the scores are AI-estimated variance."

**Q: How would you scale this to handle 10,000 concurrent users?**
> "The architecture is already mostly stateless — Firebase handles auth scaling automatically, and Open-Meteo has generous rate limits. The bottleneck would be Gemini API throughput. I'd add a server-side queue (Cloud Tasks or BullMQ) so analysis requests don't hit the client-side API key limit. I'd also move the weather cache from module-level to Redis, shared across all sessions. For the frontend, the lazy-loading and CDN caching already handle traffic spikes well."

**Q: What would you add if you had another 2 weeks?**
> "Three things: First, real historical weather trend charts — I've already integrated the Open-Meteo historical archive endpoint, so it's a matter of rendering a line chart with Recharts. Second, unit tests — I'd use Vitest and React Testing Library, focusing on the route guards, AuthContext state machine, and the API helper functions. Third, a webhook notification system — when an admin approves a homeowner application, send an email automatically via Firebase Functions + SendGrid."

**Q: What's the biggest technical debt in the current version?**
> "Tools.jsx is still the largest file at around 450 lines. The PDF generation logic, the location comparison panel, the live map component, and the email request form are all in the same file. I'd extract each into its own module: `AnalysisMap.jsx`, `LocationComparison.jsx`, `ReportRequestForm.jsx`, and a `utils/pdf.js` module. This would make the components individually testable and the file much easier to navigate."
