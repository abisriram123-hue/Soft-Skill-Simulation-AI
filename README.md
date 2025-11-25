# Gemini Proxy (development)

This small server forwards requests from the frontend to Google's Generative API (Gemini). It keeps your `GOOGLE_API_KEY` on the server side so it isn't exposed to the browser.

## Where to put the Gemini API key

Create a file `server/.env` (copy from `server/.env.example`) and add your API key and optionally the model name:

```
GOOGLE_API_KEY=YOUR_API_KEY_HERE
GEMINI_MODEL=text-bison-001
PORT=5178
```

- `GOOGLE_API_KEY`: Your Google API key for the Generative API.
- `GEMINI_MODEL`: Model identifier (e.g., `text-bison-001` or `models/gemini-1.0`) depending on availability.
- `PORT`: Port the proxy listens on (default `5178`).

## Run locally

From the `server` folder:

```powershell
cd 'c:\Users\abiram\Documents\induction day report\project\server'
npm install
npm start
```

Then run the frontend dev server from project root (Vite). The frontend is configured to proxy `/api` to the proxy server in `vite.config.ts`.

## Security notes

- Do not commit your `.env` file or API key to source control.
- Use a secure backend and proper authentication for production environments. This proxy is intended for local development only.
