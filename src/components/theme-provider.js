"use strict";
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.useTheme = void 0;
exports.ThemeProvider = ThemeProvider;
/* eslint-disable react-refresh/only-export-components */
var React = require("react");
var COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";
var THEME_VALUES = ["dark", "light", "system"];
var ThemeProviderContext = React.createContext(undefined);
function isTheme(value) {
    if (value === null) {
        return false;
    }
    return THEME_VALUES.includes(value);
}
function getSystemTheme() {
    if (window.matchMedia(COLOR_SCHEME_QUERY).matches) {
        return "dark";
    }
    return "light";
}
function disableTransitionsTemporarily() {
    var style = document.createElement("style");
    style.appendChild(document.createTextNode("*,*::before,*::after{-webkit-transition:none!important;transition:none!important}"));
    document.head.appendChild(style);
    return function () {
        window.getComputedStyle(document.body);
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                style.remove();
            });
        });
    };
}
function isEditableTarget(target) {
    if (!(target instanceof HTMLElement)) {
        return false;
    }
    if (target.isContentEditable) {
        return true;
    }
    var editableParent = target.closest("input, textarea, select, [contenteditable='true']");
    if (editableParent) {
        return true;
    }
    return false;
}
function ThemeProvider(_a) {
    var children = _a.children, _b = _a.defaultTheme, defaultTheme = _b === void 0 ? "system" : _b, _c = _a.storageKey, storageKey = _c === void 0 ? "theme" : _c, _d = _a.disableTransitionOnChange, disableTransitionOnChange = _d === void 0 ? true : _d, props = __rest(_a, ["children", "defaultTheme", "storageKey", "disableTransitionOnChange"]);
    var _e = React.useState(function () {
        var storedTheme = localStorage.getItem(storageKey);
        if (isTheme(storedTheme)) {
            return storedTheme;
        }
        return defaultTheme;
    }), theme = _e[0], setThemeState = _e[1];
    var setTheme = React.useCallback(function (nextTheme) {
        localStorage.setItem(storageKey, nextTheme);
        setThemeState(nextTheme);
    }, [storageKey]);
    var applyTheme = React.useCallback(function (nextTheme) {
        var root = document.documentElement;
        var resolvedTheme = nextTheme === "system" ? getSystemTheme() : nextTheme;
        var restoreTransitions = disableTransitionOnChange
            ? disableTransitionsTemporarily()
            : null;
        root.classList.remove("light", "dark");
        root.classList.add(resolvedTheme);
        if (restoreTransitions) {
            restoreTransitions();
        }
    }, [disableTransitionOnChange]);
    React.useEffect(function () {
        applyTheme(theme);
        if (theme !== "system") {
            return undefined;
        }
        var mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);
        var handleChange = function () {
            applyTheme("system");
        };
        mediaQuery.addEventListener("change", handleChange);
        return function () {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, [theme, applyTheme]);
    React.useEffect(function () {
        var handleKeyDown = function (event) {
            if (event.repeat) {
                return;
            }
            if (event.metaKey || event.ctrlKey || event.altKey) {
                return;
            }
            if (isEditableTarget(event.target)) {
                return;
            }
            if (event.key.toLowerCase() !== "d") {
                return;
            }
            setThemeState(function (currentTheme) {
                var nextTheme = currentTheme === "dark"
                    ? "light"
                    : currentTheme === "light"
                        ? "dark"
                        : getSystemTheme() === "dark"
                            ? "light"
                            : "dark";
                localStorage.setItem(storageKey, nextTheme);
                return nextTheme;
            });
        };
        window.addEventListener("keydown", handleKeyDown);
        return function () {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [storageKey]);
    React.useEffect(function () {
        var handleStorageChange = function (event) {
            if (event.storageArea !== localStorage) {
                return;
            }
            if (event.key !== storageKey) {
                return;
            }
            if (isTheme(event.newValue)) {
                setThemeState(event.newValue);
                return;
            }
            setThemeState(defaultTheme);
        };
        window.addEventListener("storage", handleStorageChange);
        return function () {
            window.removeEventListener("storage", handleStorageChange);
        };
    }, [defaultTheme, storageKey]);
    var value = React.useMemo(function () { return ({
        theme: theme,
        setTheme: setTheme,
    }); }, [theme, setTheme]);
    return (<ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>);
}
var useTheme = function () {
    var context = React.useContext(ThemeProviderContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};
exports.useTheme = useTheme;
