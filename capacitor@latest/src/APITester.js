"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.APITester = APITester;
var button_1 = require("@/components/ui/button");
var input_1 = require("@/components/ui/input");
var label_1 = require("@/components/ui/label");
var select_1 = require("@/components/ui/select");
var textarea_1 = require("@/components/ui/textarea");
var react_1 = require("react");
function APITester() {
    var _this = this;
    var responseInputRef = (0, react_1.useRef)(null);
    var testEndpoint = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var form, formData, endpoint, url, method, res, data, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    e.preventDefault();
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 4, , 5]);
                    form = e.currentTarget;
                    formData = new FormData(form);
                    endpoint = formData.get("endpoint");
                    url = new URL(endpoint, location.href);
                    method = formData.get("method");
                    return [4 /*yield*/, fetch(url, { method: method })];
                case 2:
                    res = _a.sent();
                    return [4 /*yield*/, res.json()];
                case 3:
                    data = _a.sent();
                    responseInputRef.current.value = JSON.stringify(data, null, 2);
                    return [3 /*break*/, 5];
                case 4:
                    error_1 = _a.sent();
                    responseInputRef.current.value = String(error_1);
                    return [3 /*break*/, 5];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    return (<div className="flex flex-col gap-6">
      <form onSubmit={testEndpoint} className="flex items-center gap-2">
        <label_1.Label htmlFor="method" className="sr-only">
          Method
        </label_1.Label>
        <select_1.Select name="method" defaultValue="GET">
          <select_1.SelectTrigger className="w-[100px]" id="method">
            <select_1.SelectValue placeholder="Method"/>
          </select_1.SelectTrigger>
          <select_1.SelectContent align="start">
            <select_1.SelectItem value="GET">GET</select_1.SelectItem>
            <select_1.SelectItem value="PUT">PUT</select_1.SelectItem>
          </select_1.SelectContent>
        </select_1.Select>
        <label_1.Label htmlFor="endpoint" className="sr-only">
          Endpoint
        </label_1.Label>
        <input_1.Input id="endpoint" type="text" name="endpoint" defaultValue="/api/hello" placeholder="/api/hello"/>
        <button_1.Button type="submit" variant="secondary">
          Send
        </button_1.Button>
      </form>
      <label_1.Label htmlFor="response" className="sr-only">
        Response
      </label_1.Label>
      <textarea_1.Textarea ref={responseInputRef} id="response" readOnly placeholder="Response will appear here..." className="min-h-[140px] font-mono resize-y"/>
    </div>);
}
