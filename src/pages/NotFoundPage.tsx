import { Link } from "react-router-dom";

export const NotFoundPage = () => (
  <section className="page">
    <div className="empty-state">
      <h1>Page not found</h1>
      <Link className="primary-action" to="/">
        Back to decks
      </Link>
    </div>
  </section>
);
