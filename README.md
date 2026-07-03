# Burger House MERN App

React/Vite frontend with an Express backend for burger restaurant content, contact messages, and food orders.

## Run

```powershell
npm.cmd install
npm.cmd run mern
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5050`

## Environment

Create `.env` in this folder when using MongoDB:

```env
MONGO_URI=mongodb://127.0.0.1:27017/hush-restaurant
PORT=5050
```

Without `MONGO_URI`, the API still works with in-memory fallback data for local testing.

## API

- `GET /api/health`
- `GET /api/restaurant`
- `POST /api/contact-messages`
- `GET /api/contact-messages`
- `POST /api/orders`
- `GET /api/orders`

For deployed frontend/backend on different domains, set:

```env
VITE_API_URL=https://your-backend-url.example
```
