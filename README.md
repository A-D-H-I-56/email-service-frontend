# Email Service Frontend

A modern, single-page frontend for testing and demonstrating an email delivery API. The UI presents a polished landing experience with a live email sandbox that posts JSON payloads to your backend.

## Features

- Clean landing layout with headline metrics and feature highlights.
- Email sandbox form with inline validation and status feedback.
- Payload preview for quick debugging.
- Tailwind-driven styling with custom typography.

## Tech Stack

- React + Vite
- Tailwind CSS (via Vite plugin)

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Configure the API base URL

Create a `.env` file in the project root:

```bash
VITE_API_BASE_URL=http://localhost:5000
```

The frontend posts to `${VITE_API_BASE_URL}/api/send-email`.

### 3) Run locally

```bash
npm run dev
```

## Build and Preview

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
	components/
		Button.jsx
		FeatureCard.jsx
		Input.jsx
		Textarea.jsx
	pages/
		Home.jsx
	App.jsx
	index.css
	main.jsx
```

## Deployment (Vercel)

This project is configured as a single-page app. The included `vercel.json` rewrites all routes to `index.html`.

1. Push to a Git repository.
2. Import the repo into Vercel.
3. Add `VITE_API_BASE_URL` in the Vercel project environment variables.

## API Expectations

The backend should accept:

```json
{
  "to": "string",
  "subject": "string",
  "htmlContent": "string"
}
```

And return a non-2xx response on failure.

## License

MIT
