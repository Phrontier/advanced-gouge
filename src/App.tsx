import { Outlet } from "react-router-dom";
import { AuthPanel } from "./components/AuthPanel";

export const App = () => (
  <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="/" aria-label="Advanced Gouge home">
        <span className="brand-mark">AG</span>
        <span>Advanced Gouge</span>
      </a>
      <AuthPanel />
    </header>
    <main>
      <Outlet />
    </main>
  </div>
);
