import React, { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');
  const [sentiment, setSentiment] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const analyzeSentiment = async () => {
    setLoading(true);
    setError(null);
    setSentiment(null);

    try {
      const response = await fetch('http://127.0.0.1:8001/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze sentiment');
      }

      const data = await response.json();
      setSentiment(data.sentiment);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Sentiment Analysis System (NLP Project)</h1>
        <h2>Enter any sentence to analyze sentiment</h2>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your text here..."
        ></textarea>

        <button onClick={analyzeSentiment} disabled={loading}>
          {loading ? 'Analyzing...' : 'Analyze Sentiment'}
        </button>

        {error && <p className="error">Error: {error}</p>}

        {sentiment && (
          <p className={`result ${sentiment}`}>
            {sentiment === 'positive'
              ? '😊 Positive Sentiment'
              : '😠 Negative Sentiment'}
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
