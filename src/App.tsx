import { useEffect } from "react"
import { Capacitor } from "@capacitor/core"
import { StatusBar, Style } from "@capacitor/status-bar"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  CheckCircle2,
  ChevronRight,
  Layers,
  Moon,
  Rocket,
  Settings,
  Sun,
  Target,
} from "lucide-react"

function useStatusBar() {
  const { theme } = useTheme()

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return

    const isDark =
      theme === "dark" ||
      (theme === "system" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)

    StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light })
    StatusBar.setOverlaysWebView({ overlay: true })
  }, [theme])
}

function Navbar() {
  const { theme, setTheme } = useTheme()

  return (
    <nav
      className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Layers className="size-5 text-primary" />
          <span className="text-base font-semibold tracking-tight">
            ViteApp
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle theme"
        >
          <Sun className="size-4 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute size-4 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
        </Button>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent px-6 py-12">
      <div className="relative z-10 flex flex-col items-start gap-4">
        <Badge variant="secondary">
          <Rocket className="size-3" data-icon="inline-start" />
          Getting Started
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome to ViteApp
        </h1>
        <p className="max-w-md text-base text-muted-foreground">
          Your productivity companion. Track tasks, set goals, and stay
          organized — all in one place.
        </p>
        <Button size="lg" className="mt-2">
          Get Started
          <ChevronRight className="size-4" data-icon="inline-end" />
        </Button>
      </div>
      <div
        className="absolute -right-12 -top-12 size-48 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-8 -left-8 size-32 rounded-full bg-primary/5 blur-2xl"
        aria-hidden="true"
      />
    </section>
  )
}

interface ChecklistItem {
  id: string
  label: string
  checked: boolean
}

function ChecklistCard({
  title,
  description,
  icon: Icon,
  items,
  badge,
}: {
  title: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  items: ChecklistItem[]
  badge?: { label: string; variant: "default" | "secondary" | "outline" }
}) {
  const completedCount = items.filter((i) => i.checked).length

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="size-4 text-primary" />
          <CardTitle>{title}</CardTitle>
          {badge && (
            <Badge variant={badge.variant} className="ml-auto">
              {badge.label}
            </Badge>
          )}
        </div>
        <CardDescription>{description}</CardDescription>
        <p className="text-xs text-muted-foreground">
          {completedCount} of {items.length} completed
        </p>
      </CardHeader>
      <Separator />
      <CardContent>
        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              <Checkbox
                id={item.id}
                defaultChecked={item.checked}
                aria-label={item.label}
              />
              <label
                htmlFor={item.id}
                className={`text-sm leading-none ${
                  item.checked
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {item.label}
              </label>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

const gettingStartedItems: ChecklistItem[] = [
  { id: "gs-1", label: "Create your account", checked: true },
  { id: "gs-2", label: "Set up your profile", checked: true },
  { id: "gs-3", label: "Connect your calendar", checked: false },
  { id: "gs-4", label: "Invite team members", checked: false },
]

const dailyGoalsItems: ChecklistItem[] = [
  { id: "dg-1", label: "Morning standup", checked: true },
  { id: "dg-2", label: "Review pull requests", checked: false },
  { id: "dg-3", label: "Update project board", checked: false },
  { id: "dg-4", label: "Write documentation", checked: false },
  { id: "dg-5", label: "End-of-day summary", checked: false },
]

const settingsItems: ChecklistItem[] = [
  { id: "st-1", label: "Enable notifications", checked: true },
  { id: "st-2", label: "Configure dark mode", checked: true },
  { id: "st-3", label: "Set default timezone", checked: true },
  { id: "st-4", label: "Enable two-factor auth", checked: false },
]

export default function App() {
  useStatusBar()

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main className="flex flex-1 flex-col gap-6 px-4 py-6">
        <HeroSection />

        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold tracking-tight">
            Your Checklists
          </h2>

          <ChecklistCard
            title="Getting Started"
            description="Complete these steps to set up your workspace"
            icon={CheckCircle2}
            items={gettingStartedItems}
            badge={{ label: "2/4", variant: "outline" }}
          />

          <ChecklistCard
            title="Daily Goals"
            description="Today's tasks and objectives"
            icon={Target}
            items={dailyGoalsItems}
            badge={{ label: "1/5", variant: "secondary" }}
          />

          <ChecklistCard
            title="Settings"
            description="Recommended configuration for your account"
            icon={Settings}
            items={settingsItems}
            badge={{ label: "3/4", variant: "default" }}
          />
        </div>
      </main>
    </div>
  )
}
