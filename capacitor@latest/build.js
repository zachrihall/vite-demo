#!/usr/bin/env bun
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var bun_plugin_tailwind_1 = require("bun-plugin-tailwind");
var fs_1 = require("fs");
var promises_1 = require("fs/promises");
var path_1 = require("path");
if (process.argv.includes("--help") || process.argv.includes("-h")) {
    console.log("\n\uD83C\uDFD7\uFE0F  Bun Build Script\n\nUsage: bun run build.ts [options]\n\nCommon Options:\n  --outdir <path>          Output directory (default: \"dist\")\n  --minify                 Enable minification (or --minify.whitespace, --minify.syntax, etc)\n  --sourcemap <type>      Sourcemap type: none|linked|inline|external\n  --target <target>        Build target: browser|bun|node\n  --format <format>        Output format: esm|cjs|iife\n  --splitting              Enable code splitting\n  --packages <type>        Package handling: bundle|external\n  --public-path <path>     Public path for assets\n  --env <mode>             Environment handling: inline|disable|prefix*\n  --conditions <list>      Package.json export conditions (comma separated)\n  --external <list>        External packages (comma separated)\n  --banner <text>          Add banner text to output\n  --footer <text>          Add footer text to output\n  --define <obj>           Define global constants (e.g. --define.VERSION=1.0.0)\n  --help, -h               Show this help message\n\nExample:\n  bun run build.ts --outdir=dist --minify --sourcemap=linked --external=react,react-dom\n");
    process.exit(0);
}
var toCamelCase = function (str) { return str.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); }); };
var parseValue = function (value) {
    if (value === "true")
        return true;
    if (value === "false")
        return false;
    if (/^\d+$/.test(value))
        return parseInt(value, 10);
    if (/^\d*\.\d+$/.test(value))
        return parseFloat(value);
    if (value.includes(","))
        return value.split(",").map(function (v) { return v.trim(); });
    return value;
};
function parseArgs() {
    var _a;
    var _b, _c;
    var config = {};
    var args = process.argv.slice(2);
    for (var i = 0; i < args.length; i++) {
        var arg = args[i];
        if (arg === undefined)
            continue;
        if (!arg.startsWith("--"))
            continue;
        if (arg.startsWith("--no-")) {
            var key_1 = toCamelCase(arg.slice(5));
            config[key_1] = false;
            continue;
        }
        if (!arg.includes("=") && (i === args.length - 1 || ((_b = args[i + 1]) === null || _b === void 0 ? void 0 : _b.startsWith("--")))) {
            var key_2 = toCamelCase(arg.slice(2));
            config[key_2] = true;
            continue;
        }
        var key = void 0;
        var value = void 0;
        if (arg.includes("=")) {
            _a = arg.slice(2).split("=", 2), key = _a[0], value = _a[1];
        }
        else {
            key = arg.slice(2);
            value = (_c = args[++i]) !== null && _c !== void 0 ? _c : "";
        }
        key = toCamelCase(key);
        if (key.includes(".")) {
            var _d = key.split("."), parentKey = _d[0], childKey = _d[1];
            config[parentKey] = config[parentKey] || {};
            config[parentKey][childKey] = parseValue(value);
        }
        else {
            config[key] = parseValue(value);
        }
    }
    return config;
}
var formatFileSize = function (bytes) {
    var units = ["B", "KB", "MB", "GB"];
    var size = bytes;
    var unitIndex = 0;
    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }
    return "".concat(size.toFixed(2), " ").concat(units[unitIndex]);
};
console.log("\n🚀 Starting build process...\n");
var cliConfig = parseArgs();
var outdir = cliConfig.outdir || path_1.default.join(process.cwd(), "dist");
if ((0, fs_1.existsSync)(outdir)) {
    console.log("\uD83D\uDDD1\uFE0F Cleaning previous build at ".concat(outdir));
    await (0, promises_1.rm)(outdir, { recursive: true, force: true });
}
var start = performance.now();
var entrypoints = __spreadArray([], new Bun.Glob("**.html").scanSync("src"), true).map(function (a) { return path_1.default.resolve("src", a); })
    .filter(function (dir) { return !dir.includes("node_modules"); });
console.log("\uD83D\uDCC4 Found ".concat(entrypoints.length, " HTML ").concat(entrypoints.length === 1 ? "file" : "files", " to process\n"));
var result = await Bun.build(__assign({ entrypoints: entrypoints, outdir: outdir, plugins: [bun_plugin_tailwind_1.default], minify: true, target: "browser", sourcemap: "linked", define: {
        "process.env.NODE_ENV": JSON.stringify("production"),
    } }, cliConfig));
var end = performance.now();
var outputTable = result.outputs.map(function (output) { return ({
    File: path_1.default.relative(process.cwd(), output.path),
    Type: output.kind,
    Size: formatFileSize(output.size),
}); });
console.table(outputTable);
var buildTime = (end - start).toFixed(2);
console.log("\n\u2705 Build completed in ".concat(buildTime, "ms\n"));
