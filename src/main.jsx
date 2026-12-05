import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
import "./extra.css";
import { blockSaving, hostAllowed } from "./protect.js";

const root = document.getElementById("root");
if (!hostAllowed()) {
  root.innerHTML =
    '<p style="font:16px system-ui;padding:40px;color:#e6ece1">This preview is not available on this address.</p>';
} else {
  blockSaving();
  createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
