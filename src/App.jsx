export default function App() {
  return (
    <main className="page">
      <section className="card" aria-labelledby="page-title">
        <img className="logo" src="/logo.png" alt="" />
        <p className="eyebrow">Progressive web app</p>
        <h1 id="page-title">A little cache goes a long way.</h1>
        <p className="intro">
          This React app precaches its core files during service worker
          installation, so they are ready to use offline.
        </p>
        <div className="status">
          <span className="status-dot" aria-hidden="true" />
          <span>Static files are ready to be cached</span>
        </div>
      </section>
      <footer>Built with React and a service worker.</footer>
    </main>
  );
}
