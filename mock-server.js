// Delete later
// Tiny mock of the QA service for local testing: GET /answer?question=...
import http from 'node:http';

const PORT = process.env.PORT || 8000;

http
  .createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (url.pathname !== '/answer') {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      return res.end('Not found');
    }
    const question = url.searchParams.get('question') || '';
    setTimeout(() => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      const body = /\?$/.test(question.trim()) && question.toLowerCase().includes('unknown')
        ? { answer_candidate: 'unanswerable', sources: [] }
        : { answer_candidate: `Mock answer to: "${question}"`, sources: ['Example Article', 'Another Source Title'] };
      res.end(JSON.stringify(body));
    }, 800);
  })
  .listen(PORT, () => console.log(`Mock QA server on http://localhost:${PORT}`));
