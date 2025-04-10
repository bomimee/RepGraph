import { createElement } from "react";

export function preview() {
    return (
        <div>
            <h1>Bomgraph</h1>
        </div>
    );
}

export function getPreviewCss() {
    return require("./ui/Bomgraph.css");
}
