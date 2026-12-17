import React from "react";
import ReactDOM from "react-dom/client";
import "./app.css"
import { ColorProvider } from "./app/providers/color-provider";
import Popout from "./app/pages/window/popout";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <ColorProvider>
            <Popout />
        </ColorProvider>
    </React.StrictMode>
)