import { useState } from 'react';
import { fetchFromUrl, buildProfilePayload } from './api';

function App() {
  const [targetUrl, setTargetUrl] = useState('http://localhost:4000/exec?cmd=2+2');
  const [response, setResponse] = useState('');
  const [error, setError] = useState('');

  const handleFetch = async () => {
    setError('');
    try {
      const res = await fetchFromUrl(targetUrl);
      setResponse(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setError(err.message);
      setResponse('');
    }
  };

  const sampleProfile = buildProfilePayload({ name: 'demo', note: '<script>alert(1)</script>' });

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Vulminator Demo UI</h1>
      <p>This UI intentionally lets you call any URL so scanners can prove SSRF coverage.</p>
      <label htmlFor="url-input">Target URL</label>
      <input
        id="url-input"
        type="text"
        value={targetUrl}
        onChange={(e) => setTargetUrl(e.target.value)}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <button onClick={handleFetch}>Fetch</button>
      {error && <pre style={{ color: 'red' }}>Error: {error}</pre>}
      {response && (
        <div>
          <h2>Response</h2>
          <pre>{response}</pre>
        </div>
      )}
      <p>Sample payload ready for upload (not sanitized): {sampleProfile.getBoundary?.()}</p>
    </div>
  );
}

export default App;
