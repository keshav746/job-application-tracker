# Job Application Tracker + Application Lift

The Application Lift is integrated into the existing React dashboard. It reads the same authenticated `jobs` data already fetched by `frontend/src/App.jsx` from `GET /api/jobs`; no new MongoDB collection or backend endpoint is required.

## Run locally

### 1. Backend
Open a terminal:
```bash
cd backend
npm install
npm start
```
Keep this terminal running. The backend uses your existing `backend/.env` file. Do not commit or share that file.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite.

## Using Application Lift
1. Sign in to your existing account.
2. Add or select an application in the tracker.
3. Scroll to **Application Lift** or click **Application Lift** in the header.
4. Choose a saved company/job from the selector.
5. The lift shows the saved status: Applied, Interview, Selected, or Rejected.
6. To change the lift position, edit that application in the existing tracker and save its new status. The existing app refreshes its jobs list, and the lift reflects the updated status.

The lift counts are calculated from the signed-in user's applications returned by the existing authenticated API. It does not create sample jobs or change existing records by itself.

## Files added/changed
- Added `frontend/src/components/ApplicationLift.jsx`
- Added `frontend/src/components/ApplicationLift.css`
- Updated `frontend/src/App.jsx` to render the component with the existing `jobs` state and add a header shortcut.
- Updated `frontend/src/App.css` for the header shortcut.

No backend files, authentication flow, or database schema were changed.
