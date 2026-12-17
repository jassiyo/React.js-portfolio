# Portfolio API

Express + MongoDB backend for the portfolio admin panel. The site reads its content from
`GET /api/content`; the admin panel (`<site>/#/admin`) logs in and saves with `PUT /api/content`.
If the API is down, the site shows the content bundled in `src/content.js`.

## Run locally

```bash
cd server
npm install
cp .env.example .env   # set ADMIN_PASSWORD and JWT_SECRET
npm run dev            # http://localhost:5000
npm test
```

Without `MONGODB_URI`, data is saved to `server/data.json`.

## Deploy (free tiers)

1. **Database:** create a free cluster on MongoDB Atlas, add a database user, allow
   network access from `0.0.0.0/0`, and copy the connection string.
2. **API:** on Render, create a Web Service from this repo with:
   - Root directory: `server`
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment: `ADMIN_PASSWORD`, `JWT_SECRET`, `MONGODB_URI`,
     `ALLOWED_ORIGINS=https://jassiyo.github.io`
3. **Frontend (one last time):** in the project root create `.env` with
   `REACT_APP_API_URL=https://<your-service>.onrender.com`, then `npm run deploy`.

After that, edit everything at `https://jassiyo.github.io/React.js-portfolio/#/admin`.
No more frontend deploys for content changes.

Note: Render's free tier sleeps after inactivity. The first visit after a sleep shows the
bundled content for ~30-50 s until the API wakes, then switches to the saved content.
