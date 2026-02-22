# Expense Tracker API

Backend API for Expense Tracker PWA using Vercel Serverless Functions.

## Architecture

```
Frontend (GitHub Pages) → Vercel API → GitHub API (expenses-data repo)
```

## Endpoints

### GET /api/expenses
Returns expenses data (encrypted or plain JSON)

### PUT /api/expenses
Updates expenses data

**Body:**
```json
{
  "content": "encrypted_or_plain_json_string"
}
```

### GET /api/settings
Returns settings data (encrypted or plain JSON)

### PUT /api/settings
Updates settings data

**Body:**
```json
{
  "content": "encrypted_or_plain_json_string"
}
```

## Authentication

All endpoints require Bearer token authentication:

```
Authorization: Bearer YOUR_API_SECRET
```

## Environment Variables

Required in Vercel:

- `GITHUB_TOKEN` - Personal Access Token with `repo` scope
- `API_SECRET` - Random secret for API authentication
- `GITHUB_OWNER` - GitHub username (default: Davix81)
- `GITHUB_REPO` - Repository name (default: expenses-data)
- `GITHUB_BRANCH` - Branch name (default: main)

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file:
   ```
   GITHUB_TOKEN=your_github_token
   API_SECRET=your_api_secret
   GITHUB_OWNER=Davix81
   GITHUB_REPO=expenses-data
   GITHUB_BRANCH=main
   ```

3. Run dev server:
   ```bash
   npm run dev
   ```

4. Test endpoints:
   ```bash
   curl -H "Authorization: Bearer your_api_secret" \
        http://localhost:3000/api/expenses
   ```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Configure environment variables in Vercel dashboard

### Or Deploy via GitHub

1. Push to GitHub
2. Import project in Vercel dashboard
3. Configure environment variables
4. Deploy

## Security

- GitHub token is stored securely in Vercel environment variables
- API requires authentication via API_SECRET
- CORS configured for specific origin (GitHub Pages)
- No tokens exposed in frontend code

## CORS

Configured to allow requests from:
- `https://davix81.github.io`

To allow additional origins, update `vercel.json`.
