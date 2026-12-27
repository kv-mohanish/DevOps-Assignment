import { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';

const apiUrl = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '');

export default function Home() {
  const [message, setMessage] = useState('Loading...');
  const [status, setStatus] = useState('Checking backend…');
  const [connected, setConnected] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setConnected(false);
    setStatus('Checking backend…');
    setMessage('Loading…');
    const config = { timeout: 5000, signal: controller.signal };
    const fetchData = async () => {
      try {
        // First check if backend is healthy
        const healthCheck = await axios.get(`${apiUrl}/api/health`, config);
        
        if (healthCheck.data.status === 'healthy') {
          
          // Then fetch the message
          const response = await axios.get(`${apiUrl}/api/message`, config);
          setMessage(response.data.message);
          setStatus('Backend is connected!');
          setConnected(true);
        } else {
          throw new Error('Unexpected health response');
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        setMessage('Failed to connect to the backend');
        setStatus('Backend connection failed');
        console.error('Error:', error);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [attempt]);

  return (
    <div className="container">
      <Head>
        <title>DevOps Assignment</title>
        <meta name="description" content="DevOps Assignment with FastAPI and Next.js" />
      </Head>

      <main>
        <h1>DevOps Assignment</h1>
        <div className="status" role="status" aria-live="polite">
          <p>Status: <span className={connected ? 'success' : 'error'}>{status}</span></p>
        </div>
        <div className="message-box">
          <h2>Backend Message:</h2>
          <p>{message}</p>
        </div>
        <button type="button" onClick={() => setAttempt((value) => value + 1)}>Retry connection</button>
        <div className="info">
          <p>Backend URL: {apiUrl}</p>
        </div>
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          padding: 0 0.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        main {
          padding: 5rem 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        h1 {
          margin: 0;
          line-height: 1.15;
          font-size: 3rem;
          margin-bottom: 2rem;
        }

        .message-box {
          margin: 2rem 0;
          padding: 1.5rem;
          border: 1px solid #eaeaea;
          border-radius: 10px;
          width: 100%;
          max-width: 600px;
        }

        .success {
          color: #0070f3;
          font-weight: bold;
        }

        .error {
          color: #f00;
          font-weight: bold;
        }

        .info {
          margin-top: 2rem;
          font-size: 0.9rem;
          color: #666;
        }
      `}</style>
    </div>
  );
}
