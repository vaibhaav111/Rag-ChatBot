# BeeBot UI

React + Vite + MUI frontend wired up to the BeeBot RAG API via Axios.

## Endpoints wired

| Method | Path                        | Used for                                   |
|--------|------------------------------|---------------------------------------------|
| GET    | `/health`                    | Live connection indicator in the top bar     |
| GET    | `/v1/test-auth`               | "Test Connection" button in Settings         |
| POST   | `/v1/documents/upload`        | Documents panel (multipart upload)           |
| DELETE | `/v1/documents/{document_id}` | Documents panel (delete button)              |
| POST   | `/v1/query`                   | "Query" pill mode (single-shot retrieval)    |
| POST   | `/v1/chat/query`              | "Chat" pill mode (conversational, default)   |

All requests go through `src/api/axiosClient.js`, a single Axios instance that:
- Reads the backend base URL from `VITE_API_BASE_URL`.
- Auto-attaches `Authorization: Bearer <token>` from whatever is saved in
  Settings (gear icon in the top bar → stored in `localStorage`).
- Normalizes errors into a `friendlyMessage` shown in the UI.

## Setup

```bash
npm install
cp .env.example .env      # then edit VITE_API_BASE_URL to your API's base URL
npm run dev
```

1. Open the app, click the gear icon in the top bar.
2. Paste your bearer token, click **Test Connection** (calls `/v1/test-auth`),
   then **Save**.
3. The dot next to the model selector goes green when `/health` responds OK.
4. Type a message — it's sent to `/v1/chat/query` by default. Click the
   **Query** pill to switch to single-shot `/v1/query` instead; click **Chat**
   to switch back.
5. Click **Documents** to upload files (`/v1/documents/upload`) or delete
   previously uploaded ones (`DELETE /v1/documents/{document_id}`).

## ⚠️ Adjust to match your exact API contract

I only had your Swagger UI screenshot to go on, not the full request/response
schemas, so `src/api/endpoints.js` makes reasonable assumptions:

- **Upload** (`uploadDocuments`): sends files under a `files` form field.
  If your backend expects a different field name (e.g. `file` singular),
  change it in `endpoints.js`.
- **Upload response**: expected to return either an array of documents or
  `{ documents: [...] }`, each with `document_id`/`id` and
  `filename`/`name`. `DocumentsPanel.jsx` normalizes several shapes — tweak
  the mapping if your response looks different.
- **Query/Chat response**: expected to contain `answer` (falls back to
  `response`/`result`) and optionally `sources`. Update the field names
  pulled out in `App.jsx`'s `handleSend` if your backend uses different keys.
- **Chat history**: `chatQuery` sends `{ query, history, conversation_id }`
  where `history` is `[{ role, content }, ...]`. Adjust the shape if your
  backend expects something else (e.g. `messages` instead of `history`).
- **Auth**: assumes Bearer token auth (`Authorization: Bearer <token>`). If
  it's actually an API-key header (e.g. `X-API-Key`), change the
  interceptor in `src/api/axiosClient.js`.

Once you confirm the real schemas (e.g. from the OpenAPI JSON at
`/openapi.json` on your backend), I can tighten these up exactly.

## Structure

```
src/
  api/
    axiosClient.js     # shared axios instance + auth interceptor
    endpoints.js        # one function per backend endpoint
  hooks/
    useAuthToken.js      # persists bearer token in localStorage
    useHealthStatus.js   # polls /health every 30s
  components/
    Chat/                # ChatFeed, MessageBubble
    Documents/           # DocumentsPanel (upload/delete drawer)
    Settings/            # ApiKeyDialog (token entry + test)
    PromptCard/, TopBar/, Sidebar/, common/   # original template UI
  App.jsx                # wires state + calls into the API layer
```
