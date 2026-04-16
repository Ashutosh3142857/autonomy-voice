"use client";

// Autonomy AI — Live chat widget (configure via NEXT_PUBLIC_CHATWOOT_URL + NEXT_PUBLIC_CHATWOOT_TOKEN)
// Left stubbed: renders nothing until env vars are set so no Dograh telemetry leaks.

const CHATWOOT_BASE_URL = process.env.NEXT_PUBLIC_CHATWOOT_URL;
const CHATWOOT_WEBSITE_TOKEN = process.env.NEXT_PUBLIC_CHATWOOT_TOKEN;

declare global {
  interface Window {
    chatwootSDK?: { run: (cfg: { websiteToken: string; baseUrl: string }) => void };
    chatwootSettings?: { position?: "left" | "right"; type?: "standard" | "expanded_bubble"; launcherTitle?: string };
  }
}

export default function ChatwootWidget() {
  if (typeof window === "undefined") return null;
  if (!CHATWOOT_BASE_URL || !CHATWOOT_WEBSITE_TOKEN) return null;

  // Dynamically inject only when both env vars are present
  if (!window.chatwootSettings) {
    window.chatwootSettings = { position: "right", type: "standard", launcherTitle: "Chat with us" };
    const s = document.createElement("script");
    s.src = `${CHATWOOT_BASE_URL}/packs/js/sdk.js`;
    s.async = true;
    s.defer = true;
    s.onload = () => window.chatwootSDK?.run({ websiteToken: CHATWOOT_WEBSITE_TOKEN!, baseUrl: CHATWOOT_BASE_URL! });
    document.body.appendChild(s);
  }
  return null;
}
