import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from 'react-router-dom';
import Router from "./app/router";
import "./app.css"
import FsProvider from "./app/providers/fs-provider";
import { ColorProvider } from "./app/providers/color-provider";


ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <HashRouter>
      <ColorProvider>
        <FsProvider>
          <Router />
        </FsProvider>
      </ColorProvider>
    </HashRouter>
  </React.StrictMode>,
);
