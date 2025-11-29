import { useEffect, useState } from "react";

export default function QuoteBox({ refreshInterval = 15000 }) {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuote = async (signal) => {
    try {
      setLoading(true);
      setError(null);
      const opts = signal ? { signal } : {};
      const res = await fetch("https://api.quotable.io/random", opts);
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();
      setQuote({ content: data.content, author: data.author });
    } catch (err) {
      if (err.name !== "AbortError") setError("Failed to load quote");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchQuote(controller.signal);
    const id = setInterval(() => fetchQuote(controller.signal), refreshInterval);
    return () => {
      controller.abort();
      clearInterval(id);
    };
  }, [refreshInterval]);

  return (
    <aside className="quote-box" aria-live="polite">
      {loading && <div className="quote-loading">Loading quote…</div>}
      {error && <div className="quote-error">{error}</div>}
      {quote && !loading && !error && (
        <blockquote>
          <p className="quote-text">“{quote.content}”</p>
          <footer className="quote-author">— {quote.author}</footer>
        </blockquote>
      )}
      <div className="quote-controls">
        <button
          type="button"
          className="quote-refresh"
          onClick={() => fetchQuote()}
          aria-label="Fetch new quote"
        >
          New Quote
        </button>
      </div>
    </aside>
  );
}
