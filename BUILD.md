# Build and Deployment Guide

## Build for Production

### Root App (CRA)
```bash
cd /path/to/repo_work_frontend-main
npm run build
# Output: build/ folder
```

### Vite App (apptailwind)
```bash
cd /path/to/repo_work_frontend-main/apptailwind
npm run build
# Output: dist/ folder
```

## Environment Setup

1. Copy `.env.example` to `.env` and configure your API endpoint:
```bash
cp .env.example .env
```

2. Update `.env` with your backend API URL:
```
REACT_APP_API_URL=https://your-api-server.com/api
```

## Deployment

### Deploy CRA Build
- Copy contents of `build/` folder to your hosting service (Vercel, Netlify, AWS S3, etc.)
- Ensure your server redirects all routes to `index.html` for SPA routing

### Deploy Vite Build
- Copy contents of `apptailwind/dist/` folder to your hosting service
- Same SPA routing configuration as CRA

## Local Development

### Run both servers simultaneously:
```bash
# Terminal 1: Root CRA
npm start

# Terminal 2: Vite app
cd apptailwind
npm run dev
```

## Notes

- Both apps share the same components and auth system
- Token is stored in `localStorage` under key `app_token`
- For API integration, update the login endpoint in `src/context/AuthContext.jsx`
- Tests can be run with `npm test` from repo root
