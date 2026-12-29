import { DM_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE } from "@/lib/tools-catalog";
import ConsentBanner from "@/components/ConsentBanner";

const dmSans = DM_Sans({ subsets: ["latin"] });

const siteUrl = getSiteUrl();
const googleVerification = "FClmBzRS03b9wUSRR5L5SPTE6rE5v5Wsgy8l6A_uSNc";
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || null;
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION || null;
const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-8476288439860728";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Explore 50 in-depth open-source AI tools and Hugging Face projects — local LLM inference (Ollama, vLLM, llama.cpp), fine-tuning (Unsloth, PEFT, TRL), AI agents, RAG, image/video diffusion, and voice AI.",
  applicationName: SITE_NAME,
  keywords: [
    "open source AI tools",
    "hugging face open source tools",
    "best open source LLM tools",
    "ollama",
    "vllm",
    "llama.cpp",
    "hugging face transformers",
    "hugging face diffusers",
    "unsloth fine tuning",
    "open webui",
    "comfyui",
    "dify",
    "smolagents",
    "qdrant",
    "docling",
    "self hosted AI",
  ],
  authors: [{ name: SITE_NAME }],
  other: {
    "google-adsense-account": "ca-pub-8476288439860728",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — 50 Detailed Open-Source AI Tools`,
    description:
      "In-depth guides, VRAM specs, Hugging Face Hub compatibility, and install commands for 50 top open-source AI tools.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — 50 Detailed Open-Source AI Tools`,
    description:
      "In-depth guides, VRAM specs, Hugging Face Hub compatibility, and install commands for 50 top open-source AI tools.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: googleVerification || undefined,
    other: {
      ...(bingVerification ? { "msvalidate.01": bingVerification } : {}),
      ...(yandexVerification
        ? { "yandex-verification": yandexVerification }
        : {}),
      "google-adsense-account": "ca-pub-8476288439860728",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={dmSans.className}>
      <head>
        <script
          id="google-consent-mode-init"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function() {
                try {
                  var stored = localStorage.getItem('ost_user_consent_v2');
                  if (stored) {
                    var prefs = JSON.parse(stored);
                    gtag('consent', 'default', {
                      'ad_storage': prefs.marketing ? 'granted' : 'denied',
                      'ad_user_data': prefs.marketing ? 'granted' : 'denied',
                      'ad_personalization': prefs.personalization ? 'granted' : 'denied',
                      'analytics_storage': prefs.analytics ? 'granted' : 'denied',
                      'wait_for_update': 500
                    });
                    return;
                  }
                } catch(e) {}
                gtag('consent', 'default', {
                  'ad_storage': 'denied',
                  'ad_user_data': 'denied',
                  'ad_personalization': 'denied',
                  'analytics_storage': 'denied',
                  'wait_for_update': 500
                });
              })();
            `,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        {children}

        <ConsentBanner />

        {adsenseClient && (
          <Script
            id="adsbygoogle-init"
            async
            strategy="afterInteractive"
            crossOrigin="anonymous"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
          />
        )}

        <Analytics />
      </body>
    </html>
  );
}
