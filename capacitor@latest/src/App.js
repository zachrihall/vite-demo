"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = App;
var card_1 = require("@/components/ui/card");
var APITester_1 = require("./APITester");
require("./index.css");
var logo_svg_1 = require("./logo.svg");
var react_svg_1 = require("./react.svg");
function App() {
    return (<div className="container mx-auto p-8 text-center relative z-10">
      <div className="flex justify-center items-center gap-8 mb-8">
        <img src={logo_svg_1.default} alt="Bun Logo" className="h-36 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#646cffaa] scale-120"/>
        <img src={react_svg_1.default} alt="React Logo" className="h-36 p-6 transition-all duration-300 hover:drop-shadow-[0_0_2em_#61dafbaa] [animation:spin_20s_linear_infinite]"/>
      </div>
      <card_1.Card>
        <card_1.CardHeader className="gap-4">
          <card_1.CardTitle className="text-3xl font-bold">Bun + React</card_1.CardTitle>
          <card_1.CardDescription>
            Edit <code className="rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono">src/App.tsx</code> and save to
            test HMR
          </card_1.CardDescription>
        </card_1.CardHeader>
        <card_1.CardContent>
          <APITester_1.APITester />
        </card_1.CardContent>
      </card_1.Card>
    </div>);
}
exports.default = App;
