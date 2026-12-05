function BookIcon() {
  return (
    <svg className="book-icon" viewBox="0 0 48 40" aria-hidden="true">
      <path
        d="M24 9C19 5 11 4 4 6v28c7-2 15-1 20 3 5-4 13-5 20-3V6c-7-2-15-1-20 3Zm0 0v28"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg className="sparkle-icon" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M13 4c.8 5.6 3.4 8.2 9 9-5.6.8-8.2 3.4-9 9-.8-5.6-3.4-8.2-9-9 5.6-.8 8.2-3.4 9-9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24.5 3.5c.3 2 1.2 2.9 3.2 3.2-2 .3-2.9 1.2-3.2 3.2-.3-2-1.2-2.9-3.2-3.2 2-.3 2.9-1.2 3.2-3.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Body({ result, onRetry }) {
  switch (result.status) {
    case 'loading':
      return (
        <div className="answer-placeholder" role="status">
          <span className="dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <p>Searching Anna Julia Cooper’s writings and records…</p>
        </div>
      );

    case 'error':
      return (
        <div className="answer-placeholder error" role="alert">
          <p>
            Sorry, something went wrong: {result.error}
            <button type="button" className="link-btn" onClick={onRetry}>
              Try again
            </button>
          </p>
        </div>
      );

    case 'done':
      if (result.unanswerable) {
        return (
          <div className="answer-placeholder">
            <BookIcon />
            <p>
              I couldn’t find an answer to that question in the sources. Try rephrasing it, or ask
              about another part of her life and work.
            </p>
          </div>
        );
      }
      return (
        <div className="answer-result">
          <p className="answer-text">{result.text}</p>
          {result.sources.length > 0 && (
            <div className="sources">
              <h3>Sources</h3>
              <ol>
                {result.sources.map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      );

    default:
      return (
        <div className="answer-placeholder">
          <BookIcon />
          <p>
            Ask a question to learn about Anna Julia Cooper’s writings, activism, education, and
            lasting impact.
          </p>
        </div>
      );
  }
}

export default function AnswerCard({ result, onRetry }) {
  return (
    <section className="answer-card" aria-live="polite">
      <h2 className="answer-heading">
        Answer
      </h2>
      {result.question && result.status !== 'idle' && (
        <p className="asked">“{result.question}”</p>
      )}
      <div className="answer-body">
        <Body result={result} onRetry={onRetry} />
      </div>
    </section>
  );
}
