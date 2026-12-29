// Curated Open Source Stacks: Production-ready architectural blueprints

export const CURATED_STACKS = [
  {
    id: 'private-ai-stack',
    title: 'The 100% Private Local AI Stack',
    tagline: 'Run generative LLMs, autonomous agents, and chat interfaces with zero cloud data transmission.',
    tools: [
      { name: 'Ollama', slug: 'ollama', role: 'Local Model Execution & GPU Acceleration' },
      { name: 'Open WebUI', slug: 'open-webui', role: 'User-Friendly ChatGPT Interface & Document RAG' },
      { name: 'Flowise', slug: 'flowise', role: 'Visual Multi-Step Agent & Tool Orchestrator' },
      { name: 'LocalAI', slug: 'localai', role: 'OpenAI-Compatible REST API Gateway' },
    ],
    highlight: 'Zero per-token cost, runs completely offline, total privacy.'
  },
  {
    id: 'self-hosted-homelab',
    title: 'The Ultimate Self-Hosted HomeLab Stack',
    tagline: 'Turn any old PC, NUC, or Raspberry Pi into a resilient private cloud server.',
    tools: [
      { name: 'Docker', slug: 'docker', role: 'Standardized Container Isolation Engine' },
      { name: 'Portainer', slug: 'portainer', role: 'Web-Based Container & Log Management UI' },
      { name: 'Traefik', slug: 'traefik', role: 'Auto-Discovery Reverse Proxy & Free SSL' },
      { name: 'Pi-hole', slug: 'pihole', role: 'Network-Wide DNS Sinkhole & Ad Blocker' },
      { name: 'Uptime Kuma', slug: 'uptime-kuma', role: 'Self-Hosted Uptime & Downtime Alerts' },
    ],
    highlight: 'Runs on <$50 hardware, 100% local control, automatic SSL.'
  },
  {
    id: 'modern-fullstack',
    title: 'The Modern Open-Source Full-Stack App',
    tagline: 'A battle-tested architecture for building scalable SaaS and web applications.',
    tools: [
      { name: 'Supabase', slug: 'supabase', role: 'PostgreSQL Relational DB, Auth & WebSockets' },
      { name: 'Coolify', slug: 'coolify', role: 'Self-Hosted PaaS with Git Push Auto-Deploys' },
      { name: 'Meilisearch', slug: 'meilisearch', role: 'Sub-20ms Typo-Tolerant Search Engine' },
      { name: 'Plausible Analytics', slug: 'plausible', role: 'GDPR-Compliant Cookie-Free Visitor Tracking' },
      { name: 'n8n', slug: 'n8n', role: 'Webhook Automation & Customer Onboarding' },
    ],
    highlight: 'Saves thousands of dollars compared to Firebase + Vercel + Algolia.'
  },
  {
    id: 'privacy-security-stack',
    title: 'The Zero-Knowledge Digital Security Stack',
    tagline: 'Protect your team, credentials, and network communications from corporate tracking and breaches.',
    tools: [
      { name: 'Bitwarden', slug: 'bitwarden', role: 'Zero-Knowledge Passwords, Passkeys & 2FA' },
      { name: 'RustDesk', slug: 'rustdesk', role: 'End-to-End Encrypted Remote Desktop Access' },
      { name: 'WireGuard', slug: 'wireguard', role: 'Kernel-Level High-Speed Cryptographic VPN' },
      { name: 'authentik', slug: 'authentik', role: 'Centralized Single Sign-On (SSO) & MFA' },
    ],
    highlight: 'Audited by leading cybersecurity firms, impenetrable cryptography.'
  }
];
