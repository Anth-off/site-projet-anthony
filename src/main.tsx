import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { SiteRouter } from "./SiteRouter";
import "./styles.css";

const root = document.querySelector<HTMLDivElement>("#root");

if (!root) {
  throw new Error("Le conteneur principal de l’application est introuvable.");
}

const application = (
  <StrictMode>
    <ErrorBoundary>
      <SiteRouter pathname={window.location.pathname} />
    </ErrorBoundary>
  </StrictMode>
);

if (root.childElementCount > 0) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}
