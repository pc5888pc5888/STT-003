import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppProviders } from "./app/AppProviders";
import "./styles/tokens.css";
import "./index.css";
import "./styles/no-dark-theme.css";

import "./styles/stt-g0-shell.css";
import "./styles/stt-g1-home.css";
import "./styles/stt-g2-problems.css";
import "./styles/stt-g3-method.css";
import "./styles/stt-g4-engagement.css";

import "./styles/stt-institutional-pages.css";
import "./styles/stt-g6-insights.css";
import "./styles/stt-g9-accessibility.css";

import "./styles/convergence-accessibility.css";

import "./styles/cis-page-system.css";
import "./styles/interview-entry-navigation.css";
import "./styles/stt-english-foundation.css";
import "./styles/stt-governance-navigator.css";
import "./styles/stt-japanese-foundation.css";
import "./styles/stt-korean-foundation.css";
import "./styles/stt-header-refinement.css";

import "./styles/institutional-layout.css";

import "./styles/portrait-closing.css";
import "./styles/stt-prose.css";
import "./styles/stt-identity.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode><AppProviders><App /></AppProviders></React.StrictMode>
);
