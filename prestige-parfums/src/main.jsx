import { Component, StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { LangueProvider } from "./i18n.jsx";

/* Si le site plante, on affiche l’erreur au lieu d’une page blanche */

/* Si le site plante, on affiche l’erreur au lieu d’une page blanche */
class Garde extends Component {
  state = { erreur: null };
  static getDerivedStateFromError(erreur) {
    return { erreur };
  }
  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <div
        style={{
          fontFamily: "system-ui",
          maxWidth: 640,
          margin: "40px auto",
          padding: 20,
          border: "1px solid #c33",
          borderRadius: 12,
          background: "#fff7f7",
        }}
      >
        <h2 style={{ margin: "0 0 8px" }}>Le site a rencontré une erreur</h2>
        <p>Copiez le texte ci-dessous et envoyez-le pour obtenir de l’aide :</p>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            background: "#fff",
            padding: 10,
            borderRadius: 8,
            border: "1px solid #eee",
          }}
        >
          {String(this.state.erreur?.stack || this.state.erreur).slice(0, 1200)}
        </pre>
      </div>
    );
  }
}

const Admin = lazy(() => import("./admin/Admin.jsx"));

/* /admin/... : espace administrateur (sans l'en-tête, le panier ni les langues du site) */
function Racine() {
  const { pathname } = useLocation();
  if (
    pathname === "/login" ||
    pathname === "/admin" ||
    pathname.startsWith("/admin/")
  ) {
    return (
      <Suspense fallback={null}>
        <Admin />
      </Suspense>
    );
  }
  return (
    <LangueProvider>
      <App />
    </LangueProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Garde>
      <BrowserRouter>
        <Racine />
      </BrowserRouter>
    </Garde>
  </StrictMode>,
);
