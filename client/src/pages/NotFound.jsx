import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-mark" aria-hidden="true">404</div>
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1>We can’t find that page</h1>
      <p>The link may be incorrect, or the page may have moved.</p>
      <Link className="button button--primary" to="/">Return to MediTrack</Link>
    </main>
  );
}
