# Client Fitness Tracker with AI-Powered Diet Management

A BCA final-year project MVP based on the submitted proposal. It uses:
- **Frontend:** React + Vite + Chart.js
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Authentication:** JWT + bcrypt
- **Notifications:** In-app notification records (Firebase Cloud Messaging is an optional extension)

## Important scope note
The proposal describes an "AI-powered" system, but its specified core logic is a rule-based calorie adjustment algorithm. This implementation uses transparent rules; it does not diagnose deficiencies or prescribe medical treatment. Diet adjustments are suggestions only and should be reviewed by a qualified trainer/dietitian. The app is an academic prototype, not a medical device.

## 1. Requirements
- Node.js 20+
- MongoDB Community Server or MongoDB Atlas
- npm

## 2. Setup

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Set `MONGO_URI` in `backend/.env`. The API runs at `http://localhost:5000`.

### Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown (usually `http://localhost:5173`).

## 3. Demo account
Register a new account from the app. Choose **Trainer** to create trainer access. A trainer can add clients and create their food/body-composition records. For a quick demo, use the Register page and then add a client.

## 4. Main workflows
1. Register/login as a trainer.
2. Add a client from the dashboard.
3. Open a client to add monthly body-composition data.
4. Add daily food entries with calories, protein, carbs and fat.
5. Generate a next-day recommendation. If logged calories exceed the target, the algorithm proposes a conservative adjustment and prioritizes snacks, dinner, lunch, then breakfast.
6. Review the dashboard charts and in-app notifications.

## 5. API overview
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST /api/clients`, `GET/PUT/DELETE /api/clients/:id`
- `GET/POST /api/body-composition/:clientId`
- `GET/POST /api/food-logs/:clientId`
- `POST /api/recommendations/:clientId/generate`, `GET /api/recommendations/:clientId`
- `GET /api/notifications`

All protected routes require `Authorization: Bearer <token>`.

## 6. Database collections
- `users`: trainer/client login profiles
- `clients`: client profile and calorie target
- `bodycompositions`: monthly measurements
- `foodlogs`: daily food entries and macro nutrients
- `recommendations`: calculated next-day adjustment
- `notifications`: reminders and recommendation notices

## 7. Suggested project demonstration
Show the examiner: login → add client → add monthly body composition → add food log → generate recommendation → show chart and notification.

## 8. Academic report note
Use this source as the implementation prototype and explain the architecture, data flow, database collections, API endpoints, algorithm, test cases and limitations in your report. Replace demo branding and add screenshots from your own running application before submission.
