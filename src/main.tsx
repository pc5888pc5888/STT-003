import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProviders } from "./app/AppProviders";
import "./styles/tokens.css";
import "./index.css";
import "./styles/no-dark-theme.css";
import "./styles/approved-gcsda.css";
import "./styles/gcsda-institutional-navigator.css";
import "./styles/gcsda-header-refinement.css";

import "./styles/institutional-layout.css";

import "./styles/portrait-closing.css";
import "./styles/gcsda-typography-parity.css";
import "./styles/gcsda-identity.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </React.StrictMode>
);
