'use client';

import { useState } from 'react';

export type DemoLabels = { title: string; stop: string; start: string; loadsFrom: string; iframeTitle: string };

/**
 * The live project inside this page. It is loaded only when the reader asks for it: twelve shaders or a
 * sand simulation should not start running because somebody scrolled past.
 */
export function Demo({ url, labels }: { url: string; labels: DemoLabels }) {
  const [running, setRunning] = useState(false);
  return (
    <section className="demo" aria-labelledby="demo-title">
      <div className="demo-bar">
        <h2 id="demo-title">{labels.title}</h2>
        {running && (
          <button type="button" className="button quiet small" onClick={() => setRunning(false)}>
            {labels.stop}
          </button>
        )}
      </div>
      {running ? (
        <iframe src={url} title={labels.iframeTitle} loading="lazy" allow="autoplay; fullscreen" />
      ) : (
        <div className="demo-off">
          <button type="button" className="button" onClick={() => setRunning(true)}>
            {labels.start}
          </button>
          <p>
            {labels.loadsFrom} <span className="address">{new URL(url).host + new URL(url).pathname}</span>
          </p>
        </div>
      )}
    </section>
  );
}
