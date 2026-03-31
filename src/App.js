"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = App;
var react_1 = require("react");
var core_1 = require("@capacitor/core");
var status_bar_1 = require("@capacitor/status-bar");
var theme_provider_1 = require("@/components/theme-provider");
var button_1 = require("@/components/ui/button");
var card_1 = require("@/components/ui/card");
var checkbox_1 = require("@/components/ui/checkbox");
var separator_1 = require("@/components/ui/separator");
var badge_1 = require("@/components/ui/badge");
var lucide_react_1 = require("lucide-react");
function useStatusBar() {
    var theme = (0, theme_provider_1.useTheme)().theme;
    (0, react_1.useEffect)(function () {
        if (!core_1.Capacitor.isNativePlatform())
            return;
        var isDark = theme === "dark" ||
            (theme === "system" &&
                window.matchMedia("(prefers-color-scheme: dark)").matches);
        status_bar_1.StatusBar.setStyle({ style: isDark ? status_bar_1.Style.Dark : status_bar_1.Style.Light });
        status_bar_1.StatusBar.setOverlaysWebView({ overlay: true });
    }, [theme]);
}
function Navbar() {
    var _a = (0, theme_provider_1.useTheme)(), theme = _a.theme, setTheme = _a.setTheme;
    return (<nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <lucide_react_1.Layers className="size-5 text-primary"/>
          <span className="text-base font-semibold tracking-tight">
            ViteApp
          </span>
        </div>
        <button_1.Button variant="ghost" size="icon" onClick={function () { return setTheme(theme === "dark" ? "light" : "dark"); }} aria-label="Toggle theme">
          <lucide_react_1.Sun className="size-4 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90"/>
          <lucide_react_1.Moon className="absolute size-4 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0"/>
        </button_1.Button>
      </div>
    </nav>);
}
function HeroSection() {
    return (<section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-6 py-12">
      <div className="relative z-10 flex flex-col items-start gap-4">
        <badge_1.Badge variant="secondary">
          <lucide_react_1.Rocket className="size-3" data-icon="inline-start"/>
          Getting Started
        </badge_1.Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to ViteApp
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          Your productivity companion. Track tasks, set goals, and stay
          organized — all in one place.
        </p>
        <button_1.Button size="lg" className="mt-2">
          Get Started
          <lucide_react_1.ChevronRight className="size-4" data-icon="inline-end"/>
        </button_1.Button>
      </div>
      <div className="absolute -right-12 -top-12 size-48 rounded-full bg-primary/10 blur-3xl" aria-hidden="true"/>
      <div className="absolute -bottom-8 -left-8 size-32 rounded-full bg-primary/5 blur-2xl" aria-hidden="true"/>
    </section>);
}
function ChecklistCard(_a) {
    var title = _a.title, description = _a.description, Icon = _a.icon, items = _a.items, badge = _a.badge;
    var completedCount = items.filter(function (i) { return i.checked; }).length;
    return (<card_1.Card>
      <card_1.CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="size-4 text-primary"/>
          <card_1.CardTitle>{title}</card_1.CardTitle>
          {badge && (<badge_1.Badge variant={badge.variant} className="ml-auto">
              {badge.label}
            </badge_1.Badge>)}
        </div>
        <card_1.CardDescription>{description}</card_1.CardDescription>
        <p className="text-xs text-muted-foreground">
          {completedCount} of {items.length} completed
        </p>
      </card_1.CardHeader>
      <separator_1.Separator />
      <card_1.CardContent>
        <ul className="flex flex-col gap-3">
          {items.map(function (item) { return (<li key={item.id} className="flex items-center gap-3">
              <checkbox_1.Checkbox id={item.id} defaultChecked={item.checked} aria-label={item.label}/>
              <label htmlFor={item.id} className={"text-sm leading-none ".concat(item.checked
                ? "text-muted-foreground line-through"
                : "text-foreground")}>
                {item.label}
              </label>
            </li>); })}
        </ul>
      </card_1.CardContent>
    </card_1.Card>);
}
var gettingStartedItems = [
    { id: "gs-1", label: "Create your account", checked: true },
    { id: "gs-2", label: "Set up your profile", checked: true },
    { id: "gs-3", label: "Connect your calendar", checked: false },
    { id: "gs-4", label: "Invite team members", checked: false },
];
var dailyGoalsItems = [
    { id: "dg-1", label: "Morning standup", checked: true },
    { id: "dg-2", label: "Review pull requests", checked: false },
    { id: "dg-3", label: "Update project board", checked: false },
    { id: "dg-4", label: "Write documentation", checked: false },
    { id: "dg-5", label: "End-of-day summary", checked: false },
];
var settingsItems = [
    { id: "st-1", label: "Enable notifications", checked: true },
    { id: "st-2", label: "Configure dark mode", checked: true },
    { id: "st-3", label: "Set default timezone", checked: true },
    { id: "st-4", label: "Enable two-factor auth", checked: false },
];
function App() {
    useStatusBar();
    return (<div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex flex-1 flex-col gap-6 px-4 py-6">
        <HeroSection />

        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Your Checklists
          </h2>

          <ChecklistCard title="Getting Started" description="Complete these steps to set up your workspace" icon={lucide_react_1.CheckCircle2} items={gettingStartedItems} badge={{ label: "2/4", variant: "outline" }}/>

          <ChecklistCard title="Daily Goals" description="Today's tasks and objectives" icon={lucide_react_1.Target} items={dailyGoalsItems} badge={{ label: "1/5", variant: "secondary" }}/>

          <ChecklistCard title="Settings" description="Recommended configuration for your account" icon={lucide_react_1.Settings} items={settingsItems} badge={{ label: "3/4", variant: "default" }}/>
        </div>
      </main>
    </div>);
}
