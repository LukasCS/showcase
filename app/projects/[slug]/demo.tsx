'use client';

import { useState } from 'react';

/**
 * The live project inside this page. It is loaded only when the reader asks for it: twelve shaders or a
 * sand simulation should not start running because somebody scrolled past.
 */
export function Demo({ url, name }: { url: string; name: string }) {
  const [running, setRunning] = useState(false);
  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="demo-bar">
        <h2 id="demo-title">Try it here</h2>
        {running && (
          <button type="button" className="button quiet small" onClick={() => setRunning(false)}>
            Stop it
          </button>
        )}
      </div>
      {running ? (
        <iframe src={url} title={`${name}, running`} loading="lazy" allow="autoplay; fullscreen" />
      ) : (
        <div className="demo-off">
          <button type="button" className="button" onClick={() => setRunning(true)}>
            Start {name} on this page
          </button>
          <p>
            It loads from <span className="address">{new URL(url).host + new URL(url).pathname}</span>
          </p>
        </div>
      )}
    </section>
  );
}
