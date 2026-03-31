"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var client_1 = require("react-dom/client");
require("./index.css");
var App_tsx_1 = require("./App.tsx");
var theme_provider_tsx_1 = require("@/components/theme-provider.tsx");
(0, client_1.createRoot)(document.getElementById("root")).render(<react_1.StrictMode>
    <theme_provider_tsx_1.ThemeProvider>
      <App_tsx_1.default />
    </theme_provider_tsx_1.ThemeProvider>
  </react_1.StrictMode>);
