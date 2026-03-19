# Backend Starter

This project includes a working Express backend for the frontend coding challenge.

## Run

```bash
npm install
npm run server
```

The server runs on `http://localhost:4000`.

## Endpoints

- `GET /health`
- `GET /api/items`
- `POST /api/items` *(requires Bearer token)*
- `PUT /api/items/:id` *(requires Bearer token)*
- `DELETE /api/items/:id` *(requires Bearer token)*
- `POST /auth/login`

## Demo Login

```json
{
  "email": "danielle@example.com",
  "password": "password123"
}
```

Successful login returns:

```json
{
  "token": "frontend-demo-token",
  "user": {
    "name": "Danielle Candidate",
    "email": "danielle@example.com"
  }
}
```
