// import apiClient, { TOKEN_STORAGE_KEY } from './axiosClient.js';

// const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// /**
//  * GET /health
//  * Public health check endpoint.
//  */
// export const checkHealth = () => apiClient.get('/health');

// /**
//  * GET /v1/test-auth
//  * Verifies the current bearer token is valid.
//  */
// export const testAuth = () => apiClient.get('/v1/test-auth');

// /**
//  * POST /v1/documents/upload
//  * Uploads one or more documents for indexing (multipart/form-data).
//  * Backend only accepts a single file per request (`file` field), so when the
//  * user selects multiple files we upload them one at a time and combine the
//  * results.
//  * FIX: this previously did `formData.append('file', files[0])` and ignored
//  * every file after the first, even though DocumentsPanel lets you multi-select.
//  * @param {File[]} files
//  * @param {(progressEvent) => void} [onUploadProgress] - called with cumulative progress across all files
//  */
// export const uploadDocuments = async (files, onUploadProgress) => {
//   if (!files.length) {
//     return Promise.reject(new Error('No file selected.'));
//   }

//   const documents = [];
//   let filesUploaded = 0;
//   let chunksIndexed = 0;

//   for (let i = 0; i < files.length; i++) {
//     const formData = new FormData();
//     formData.append('file', files[i]);

//     const res = await apiClient.post('/v1/documents/upload', formData, {
//       headers: { 'Content-Type': 'multipart/form-data' },
//       onUploadProgress: (evt) => {
//         if (!onUploadProgress || !evt.total) return;
//         // Blend this file's progress into overall progress across all files.
//         const overall = ((i + evt.loaded / evt.total) / files.length) * 100;
//         onUploadProgress({ ...evt, loaded: overall, total: 100 });
//       },
//     });

//     const data = res.data || {};
//     documents.push(...(data.documents || []));
//     filesUploaded += data.files_uploaded || 0;
//     chunksIndexed += data.chunks_indexed || 0;
//   }

//   return {
//     data: { documents, files_uploaded: filesUploaded, chunks_indexed: chunksIndexed },
//   };
// };

// /**
//  * DELETE /v1/documents/{document_id}
//  */
// export const deleteDocument = (documentId) =>
//   apiClient.delete(`/v1/documents/${encodeURIComponent(documentId)}`);

// /**
//  * POST /v1/query
//  * Single-shot retrieval query (no conversation history/context).
//  */
// export const queryDocuments = (query) =>
//   apiClient.post('/v1/query', { question: query });

// /**
//  * POST /v1/chat/query
//  * Conversational RAG query - pass prior turns as history so the backend
//  * can maintain context.
//  */
// export const chatQuery = ({ query, history = [], conversationId }) =>
//   apiClient.post('/v1/chat/query', {
//     question: query,
//     conversation_id: conversationId,
//   });

// /**
//  * POST /v1/chat/query/stream
//  * Streaming conversational RAG query (Server-Sent Events).
//  * Not usable through axios (browser can't stream an axios response body),
//  * so this uses fetch directly and reads the response as a stream.
//  *
//  * @param {{ query: string, conversationId: string }} params
//  * @param {(chunk: string) => void} onChunk - called with each answer chunk as it arrives
//  * @param {(done: { sources: any[], rewritten_question: string }) => void} [onDone] - called once, with sources, when the stream finishes
//  * @param {AbortSignal} [signal] - optional, to allow cancelling the stream
//  */
// export const chatQueryStream = async ({ query, conversationId }, onChunk, onDone, signal) => {
//   const token = localStorage.getItem(TOKEN_STORAGE_KEY);

//   const response = await fetch(`${BASE_URL}/v1/chat/query/stream`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token ? { 'X-API-Key': token } : {}),
//     },
//     body: JSON.stringify({ question: query, conversation_id: conversationId }),
//     signal,
//   });

//   if (!response.ok || !response.body) {
//     let message = `Request failed with status ${response.status}`;
//     try {
//       const data = await response.json();
//       message = data.detail || data.message || message;
//     } catch {
//       // response wasn't JSON — keep the default message
//     }
//     throw new Error(message);
//   }

//   const reader = response.body.getReader();
//   const decoder = new TextDecoder();
//   let buffer = '';

//   while (true) {
//     const { value, done } = await reader.read();
//     if (done) break;

//     buffer += decoder.decode(value, { stream: true });
//     const events = buffer.split('\n\n');
//     buffer = events.pop(); // last chunk may be incomplete, keep it for next read

//     for (const rawEvent of events) {
//       const line = rawEvent.trim();
//       if (!line.startsWith('data:')) continue;
//       const payload = JSON.parse(line.slice(5).trim());

//       if (payload.type === 'chunk') {
//         onChunk(payload.content);
//       } else if (payload.type === 'done') {
//         onDone && onDone({ sources: payload.sources || [], rewritten_question: payload.rewritten_question });
//       }
//     }
//   }
// };


// /**
//  * GET /v1/documents
//  * List all uploaded documents
//  */
// export const listDocuments = () => apiClient.get('/v1/documents');

// /**
//  * GET /v1/conversations
//  * List all chat sessions (most recently active first).
//  */
// export const listConversations = () => apiClient.get('/v1/conversations');

// /**
//  * GET /v1/conversations/{conversation_id}/messages
//  * Fetch the full message history for one chat session.
//  */
// export const getConversationMessages = (conversationId) =>
//   apiClient.get(`/v1/conversations/${encodeURIComponent(conversationId)}/messages`);

// /**
//  * DELETE /v1/conversations/{conversation_id}
//  * Permanently deletes a chat session and all its messages.
//  */
// export const deleteConversation = (conversationId) =>
//   apiClient.delete(`/v1/conversations/${encodeURIComponent(conversationId)}`);



import apiClient, { TOKEN_STORAGE_KEY } from './axiosClient.js';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * GET /health
 * Public health check endpoint.
 */
export const checkHealth = () => apiClient.get('/health');

/**
 * GET /v1/test-auth
 * Verifies the current bearer token is valid.
 */
export const testAuth = () => apiClient.get('/v1/test-auth');

/**
 * POST /v1/documents/upload
 * Uploads one or more documents for indexing (multipart/form-data).
 * Backend only accepts a single file per request (`file` field), so when the
 * user selects multiple files we upload them one at a time and combine the
 * results.
 * FIX: this previously did `formData.append('file', files[0])` and ignored
 * every file after the first, even though DocumentsPanel lets you multi-select.
 * FIX: large files can take well over the default 60s axios timeout to embed
 * on the backend (local CPU embedding model), which was aborting the request
 * client-side and surfacing as "Could not reach the API" even though the
 * backend was still working. Upload requests now use a 5-minute timeout
 * instead of the global default.
 * @param {File[]} files
 * @param {(progressEvent) => void} [onUploadProgress] - called with cumulative progress across all files
 */
export const uploadDocuments = async (files, onUploadProgress) => {
  if (!files.length) {
    return Promise.reject(new Error('No file selected.'));
  }

  const UPLOAD_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes, overrides the 60s default for this request only

  const documents = [];
  let filesUploaded = 0;
  let chunksIndexed = 0;

  for (let i = 0; i < files.length; i++) {
    const formData = new FormData();
    formData.append('file', files[i]);

    const res = await apiClient.post('/v1/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: UPLOAD_TIMEOUT_MS,
      onUploadProgress: (evt) => {
        if (!onUploadProgress || !evt.total) return;
        // Blend this file's progress into overall progress across all files.
        const overall = ((i + evt.loaded / evt.total) / files.length) * 100;
        onUploadProgress({ ...evt, loaded: overall, total: 100 });
      },
    });

    const data = res.data || {};
    documents.push(...(data.documents || []));
    filesUploaded += data.files_uploaded || 0;
    chunksIndexed += data.chunks_indexed || 0;
  }

  return {
    data: { documents, files_uploaded: filesUploaded, chunks_indexed: chunksIndexed },
  };
};

/**
 * DELETE /v1/documents/{document_id}
 */
export const deleteDocument = (documentId) =>
  apiClient.delete(`/v1/documents/${encodeURIComponent(documentId)}`);

/**
 * POST /v1/query
 * Single-shot retrieval query (no conversation history/context).
 */
export const queryDocuments = (query) =>
  apiClient.post('/v1/query', { question: query });

/**
 * POST /v1/chat/query
 * Conversational RAG query - pass prior turns as history so the backend
 * can maintain context.
 */
export const chatQuery = ({ query, history = [], conversationId }) =>
  apiClient.post('/v1/chat/query', {
    question: query,
    conversation_id: conversationId,
  });

/**
 * POST /v1/chat/query/stream
 * Streaming conversational RAG query (Server-Sent Events).
 * Not usable through axios (browser can't stream an axios response body),
 * so this uses fetch directly and reads the response as a stream.
 *
 * @param {{ query: string, conversationId: string }} params
 * @param {(chunk: string) => void} onChunk - called with each answer chunk as it arrives
 * @param {(done: { sources: any[], rewritten_question: string }) => void} [onDone] - called once, with sources, when the stream finishes
 * @param {AbortSignal} [signal] - optional, to allow cancelling the stream
 */
export const chatQueryStream = async ({ query, conversationId }, onChunk, onDone, signal) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);

  const response = await fetch(`${BASE_URL}/v1/chat/query/stream`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'X-API-Key': token } : {}),
    },
    body: JSON.stringify({ question: query, conversation_id: conversationId }),
    signal,
  });

  if (!response.ok || !response.body) {
    let message = `Request failed with status ${response.status}`;
    try {
      const data = await response.json();
      message = data.detail || data.message || message;
    } catch {
      // response wasn't JSON — keep the default message
    }
    throw new Error(message);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split('\n\n');
    buffer = events.pop(); // last chunk may be incomplete, keep it for next read

    for (const rawEvent of events) {
      const line = rawEvent.trim();
      if (!line.startsWith('data:')) continue;
      const payload = JSON.parse(line.slice(5).trim());

      if (payload.type === 'chunk') {
        onChunk(payload.content);
      } else if (payload.type === 'done') {
        onDone && onDone({ sources: payload.sources || [], rewritten_question: payload.rewritten_question });
      }
    }
  }
};

/**
 * GET /v1/documents
 * List all uploaded documents
 */
export const listDocuments = () => apiClient.get('/v1/documents');

/**
 * GET /v1/conversations
 * List all chat sessions (most recently active first).
 */
export const listConversations = () => apiClient.get('/v1/conversations');

/**
 * GET /v1/conversations/{conversation_id}/messages
 * Fetch the full message history for one chat session.
 */
export const getConversationMessages = (conversationId) =>
  apiClient.get(`/v1/conversations/${encodeURIComponent(conversationId)}/messages`);

/**
 * DELETE /v1/conversations/{conversation_id}
 * Permanently deletes a chat session and all its messages.
 */
export const deleteConversation = (conversationId) =>
  apiClient.delete(`/v1/conversations/${encodeURIComponent(conversationId)}`);