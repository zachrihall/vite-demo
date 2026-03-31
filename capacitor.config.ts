import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.vitedemo.app",
  appName: "vite-demo",
  webDir: "dist",
  ios: {
    contentInset: "automatic",
    allowsLinkPreview: false,
  },
  server: {
    iosScheme: "capacitor",
  },
}

export default config
