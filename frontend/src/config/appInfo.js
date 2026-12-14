// Central place for copy that appears in multiple places (login page, about
// page, footers, etc.) so it only needs to be edited once.

export const APP_NAME = 'RAGCHATBOT';

export const APP_DEVELOPER = 'Vaibhav';

export const APP_TAGLINE =
  'RAGCHATBOT is an AI chatbot developed by Vaibhav — a retrieval-augmented ' +
  'assistant that answers questions grounded in your own documents.';

export const TECH_STACK = 'LangChain · FastAPI · Pinecone · Groq';

// Demo credential used to both sign in to this UI and authenticate chat
// requests against the backend (X-API-Key header). In a real deployment
// this would come from a real auth system, not a shared constant.
export const DEMO_API_KEY =
  import.meta.env.VITE_DEMO_API_KEY || 'VWInlmeJMgzxiloa6RnHBpwVOoKMaPIz';
