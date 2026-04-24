# ToDo-2 TypeScript Remake

This project is a TypeScript remake of the original JavaScript repo structure.

## Folders
- `backend/` → Express + TypeScript + MongoDB
- `frontend/` → React + TypeScript + Vite

## Run
Open two terminals.

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

## Notes
- Make sure MongoDB is running locally, or update the Mongo URI in `backend/.env`
- The frontend expects the backend at `http://localhost:4000`
