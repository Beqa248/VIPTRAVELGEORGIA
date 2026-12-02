import { SITE_URL } from "../lib/seo";

// Search engines AND AI assistants/crawlers are explicitly welcome on public pages.
const AI_BOTS = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",          // OpenAI / ChatGPT
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", // Anthropic / Claude
  "PerplexityBot", "Perplexity-User",                 // Perplexity
  "Google-Extended", "Googlebot", "Bingbot",          // Gemini / Google / Bing (Copilot)
  "Applebot", "Applebot-Extended",                    // Apple
  "DuckAssistBot", "MistralAI-User", "Meta-ExternalAgent", "Amazonbot", "CCBot", "YouBot",
];
const PRIVATE = ["/admin", "/api", "/*/admin", "/*/api"];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_BOTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
