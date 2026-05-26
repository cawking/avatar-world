import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/common/ErrorBoundary";
import { lockLandscape } from "./lib/orientation.ts";
import { hydrate, startAutoSave } from "./lib/persistence.ts";
import "./index.css";

async function boot() {
  lockLandscape();
  await hydrate();
  startAutoSave();
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <div className="app-root">
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </div>
    </React.StrictMode>,
  );
}

boot();

// HMR cleanup — prevent persistence subscriber leak
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    import("./lib/persistence.ts").then(({ stopAutoSave }) => stopAutoSave());
  });
}
