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
exports.navigationMenuTriggerStyle = void 0;
exports.NavigationMenu = NavigationMenu;
exports.NavigationMenuList = NavigationMenuList;
exports.NavigationMenuItem = NavigationMenuItem;
exports.NavigationMenuContent = NavigationMenuContent;
exports.NavigationMenuTrigger = NavigationMenuTrigger;
exports.NavigationMenuLink = NavigationMenuLink;
exports.NavigationMenuIndicator = NavigationMenuIndicator;
exports.NavigationMenuViewport = NavigationMenuViewport;
var React = require("react");
var class_variance_authority_1 = require("class-variance-authority");
var radix_ui_1 = require("radix-ui");
var utils_1 = require("@/lib/utils");
var lucide_react_1 = require("lucide-react");
function NavigationMenu(_a) {
    var className = _a.className, children = _a.children, _b = _a.viewport, viewport = _b === void 0 ? true : _b, props = __rest(_a, ["className", "children", "viewport"]);
    return (<radix_ui_1.NavigationMenu.Root data-slot="navigation-menu" data-viewport={viewport} className={(0, utils_1.cn)("group/navigation-menu relative flex max-w-max flex-1 items-center justify-center", className)} {...props}>
      {children}
      {viewport && <NavigationMenuViewport />}
    </radix_ui_1.NavigationMenu.Root>);
}
function NavigationMenuList(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<radix_ui_1.NavigationMenu.List data-slot="navigation-menu-list" className={(0, utils_1.cn)("group flex flex-1 list-none items-center justify-center gap-0", className)} {...props}/>);
}
function NavigationMenuItem(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<radix_ui_1.NavigationMenu.Item data-slot="navigation-menu-item" className={(0, utils_1.cn)("relative", className)} {...props}/>);
}
var navigationMenuTriggerStyle = (0, class_variance_authority_1.cva)("group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center rounded-lg px-2.5 py-1.5 text-sm font-medium transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-popup-open:bg-muted/50 data-popup-open:hover:bg-muted data-open:bg-muted/50 data-open:hover:bg-muted data-open:focus:bg-muted");
exports.navigationMenuTriggerStyle = navigationMenuTriggerStyle;
function NavigationMenuTrigger(_a) {
    var className = _a.className, children = _a.children, props = __rest(_a, ["className", "children"]);
    return (<radix_ui_1.NavigationMenu.Trigger data-slot="navigation-menu-trigger" className={(0, utils_1.cn)(navigationMenuTriggerStyle(), "group", className)} {...props}>
      {children}{" "}
      <lucide_react_1.ChevronDownIcon className="relative top-px ml-1 size-3 transition duration-300 group-data-popup-open/navigation-menu-trigger:rotate-180 group-data-open/navigation-menu-trigger:rotate-180" aria-hidden="true"/>
    </radix_ui_1.NavigationMenu.Trigger>);
}
function NavigationMenuContent(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<radix_ui_1.NavigationMenu.Content data-slot="navigation-menu-content" className={(0, utils_1.cn)("top-0 left-0 w-full p-1 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow group-data-[viewport=false]/navigation-menu:ring-1 group-data-[viewport=false]/navigation-menu:ring-foreground/10 group-data-[viewport=false]/navigation-menu:duration-300 data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none md:absolute md:w-auto group-data-[viewport=false]/navigation-menu:data-open:animate-in group-data-[viewport=false]/navigation-menu:data-open:fade-in-0 group-data-[viewport=false]/navigation-menu:data-open:zoom-in-95 group-data-[viewport=false]/navigation-menu:data-closed:animate-out group-data-[viewport=false]/navigation-menu:data-closed:fade-out-0 group-data-[viewport=false]/navigation-menu:data-closed:zoom-out-95", className)} {...props}/>);
}
function NavigationMenuViewport(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<div className={(0, utils_1.cn)("absolute top-full left-0 isolate z-50 flex justify-center")}>
      <radix_ui_1.NavigationMenu.Viewport data-slot="navigation-menu-viewport" className={(0, utils_1.cn)("origin-top-center relative mt-1.5 h-(--radix-navigation-menu-viewport-height) w-full overflow-hidden rounded-lg bg-popover text-popover-foreground shadow ring-1 ring-foreground/10 duration-100 md:w-(--radix-navigation-menu-viewport-width) data-open:animate-in data-open:zoom-in-90 data-closed:animate-out data-closed:zoom-out-90", className)} {...props}/>
    </div>);
}
function NavigationMenuLink(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<radix_ui_1.NavigationMenu.Link data-slot="navigation-menu-link" className={(0, utils_1.cn)("flex items-center gap-2 rounded-lg p-2 text-sm transition-all outline-none hover:bg-muted focus:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-1 in-data-[slot=navigation-menu-content]:rounded-md data-active:bg-muted/50 data-active:hover:bg-muted data-active:focus:bg-muted [&_svg:not([class*='size-'])]:size-4", className)} {...props}/>);
}
function NavigationMenuIndicator(_a) {
    var className = _a.className, props = __rest(_a, ["className"]);
    return (<radix_ui_1.NavigationMenu.Indicator data-slot="navigation-menu-indicator" className={(0, utils_1.cn)("top-full z-1 flex h-1.5 items-end justify-center overflow-hidden data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in", className)} {...props}>
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md"/>
    </radix_ui_1.NavigationMenu.Indicator>);
}
