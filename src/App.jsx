import { useRef, useState } from 'react';
import { askQuestion } from './api.js';
import SearchBar from './components/SearchBar.jsx';
import Suggestions from './components/Suggestions.jsx';
import AnswerCard from './components/AnswerCard.jsx';
import portrait from './assets/portrait.jpg';
import building from './assets/building.jpg';

// status: 'idle' | 'loading' | 'done' | 'error'
const INITIAL = { status: 'idle' };

export default function App() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(INITIAL);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  async function submit(text = question) {
    const q = text.trim();
    if (!q || result.status === 'loading') return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setResult({ status: 'loading', question: q });

    try {
      const { text, sources, unanswerable } = await askQuestion(q, controller.signal);
      if (controller.signal.aborted) return;
      setResult({ status: 'done', question: q, text, sources, unanswerable });
    } catch (err) {
      if (controller.signal.aborted) return;
      setResult({ status: 'error', question: q, error: err.message });
    }
  }

  function pickSuggestion(q) {
    setQuestion(q);
    inputRef.current?.focus();
  }

  return (
    <div className="page">
      <header className="brand">
        <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M6 28c4-6 9-11 18-18M10 22c-3-1-5-4-5-7 3 0 6 2 6 5M14 18c-2-2-3-5-2-8 3 1 4 4 3 7M18 14c-1-3 0-6 2-8 2 2 2 5 0 8M13 23c2 2 5 2 8 1-1-3-4-4-7-3M17 19c3 1 6 0 8-2-2-2-5-2-8 0M21 15c3 0 5-2 6-4-3-1-5 0-7 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="brand-name">Ask Cooper</span>
      </header>

      {/* Spacers share the spare height (see .spacer-top / .spacer-bottom) to place the block vertically.
          The images are positioned relative to the block, so they move with the content. */}
      <div className="spacer spacer-top" aria-hidden="true" />
      <div className="stage">
        <img className="decor decor-portrait" src={portrait} alt="" aria-hidden="true" />
        <img className="decor decor-building" src={building} alt="" aria-hidden="true" />

        <main className="content">
          <h1 className="title">
            Ask a question about <span className="title-name">Anna Julia Cooper</span>
          </h1>
          <p className="tagline">
            Explore her life, ideas, and lasting impact through our RAG pipeline grounded in trusted sources.
            {/* <br /> */}
          
          </p>

          <SearchBar
            ref={inputRef}
            value={question}
            onChange={setQuestion}
            onSubmit={submit}
            loading={result.status === 'loading'}
          />
          <Suggestions onPick={pickSuggestion} />
          <AnswerCard result={result} onRetry={() => submit(result.question)} />
        </main>
      </div>
      <div className="spacer spacer-bottom" aria-hidden="true" />

      <div className="hills" aria-hidden="true" />

      <footer className="footer">
        By <span className="dev">sonalkus</span> &amp; <span className="dev">kdebroy</span>
      </footer>
    </div>
  );
}
