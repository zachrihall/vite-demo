"use strict";
/**
 * This file is the entry point for the React app, it sets up the root
 * element and renders the App component to the DOM.
 *
 * It is included in `src/index.html`.
 */
var _a;
var _b;
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var client_1 = require("react-dom/client");
var App_1 = require("./App");
var elem = document.getElementById("root");
var app = (<react_1.StrictMode>
    <App_1.App />
  </react_1.StrictMode>);
if (import.meta.hot) {
    // With hot module reloading, `import.meta.hot.data` is persisted.
    var root = ((_a = (_b = import.meta.hot.data).root) !== null && _a !== void 0 ? _a : (_b.root = (0, client_1.createRoot)(elem)));
    root.render(app);
}
else {
    // The hot module reloading API is not available in production.
    (0, client_1.createRoot)(elem).render(app);
}
