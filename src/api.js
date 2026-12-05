const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const USE_PROXY = import.meta.env.VITE_USE_PROXY === 'true';
const TIMEOUT_MS = 60_000;

function endpoint() {
  return USE_PROXY ? '/api/answer' : `${API_URL}/answer`;
}

// Parse the service response: {"answer_candidate": "<short answer | unanswerable>", "sources": ["<title>", ...]}
// Returns { text, sources, unanswerable }.
function parseResponse(data) {
  if (data == null || typeof data !== 'object') {
    return { text: String(data ?? ''), sources: [], unanswerable: false };
  }
  const raw = data.answer_candidate ?? data.answer;
  const text = raw == null ? JSON.stringify(data, null, 2) : String(raw).trim();
  const unanswerable = text.toLowerCase() === 'unanswerable';
  const sources = Array.isArray(data.sources)
    ? [...new Set(data.sources.map((t) => String(t).trim()).filter(Boolean))]
    : [];
  return { text, sources: unanswerable ? [] : sources, unanswerable };
}

/**
 * Equivalent of: curl -G "<url>/answer" --data-urlencode "question=<question>"
 */
export async function askQuestion(question, externalSignal) {
  if (!USE_PROXY && !API_URL) {
    throw new Error('API URL is not configured. Set VITE_API_URL in your .env file.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('Request timed out')), TIMEOUT_MS);
  externalSignal?.addEventListener('abort', () => controller.abort(externalSignal.reason));

  const url = `${endpoint()}?${new URLSearchParams({ question })}`;

  try {
    const res = await fetch(url, { method: 'GET', signal: controller.signal });
    const body = await res.text();

    if (!res.ok) {
      throw new Error(`Server returned ${res.status}${body ? `: ${body.slice(0, 300)}` : ''}`);
    }

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      return { text: body, sources: [], unanswerable: false }; // plain-text response
    }
    return parseResponse(data);
  } catch (err) {
    if (err?.name === 'AbortError' || controller.signal.aborted) {
      throw new Error(controller.signal.reason?.message || 'Request cancelled');
    }
    if (err instanceof TypeError) {
      throw new Error('Could not reach the server (network or CORS error).');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
