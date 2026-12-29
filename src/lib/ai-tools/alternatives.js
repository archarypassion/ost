export const AI_ALTERNATIVES_MATRIX = [
  {
    proprietary: 'OpenAI API / ChatGPT API',
    category: 'LLM Inference & Serving',
    openSourceHero: 'vLLM + Ollama',
    heroSlug: 'vllm',
    whySwitch:
      'Run Llama, Qwen, DeepSeek, and Mistral weights on your own GPUs or laptops with OpenAI-compatible endpoints, zero per-token billing, and total data privacy.',
    tradeOff: 'Requires local VRAM or rented GPU instances; peak frontier reasoning models still compete fiercely.',
  },
  {
    proprietary: 'ChatGPT Plus / Team ($20–$30/seat)',
    category: 'Self-Hosted AI Workspace',
    openSourceHero: 'Open WebUI',
    heroSlug: 'open-webui',
    whySwitch:
      'Delivers multi-user chat, document RAG, web search, voice mode, and role-based access connected to Ollama, vLLM, or any OpenAI-compatible server.',
    tradeOff: 'Self-hosted server administration required; check Open WebUI license terms for large white-label deployments.',
  },
  {
    proprietary: 'GitHub Copilot / Cursor Pro',
    category: 'AI Coding Assistants',
    openSourceHero: 'Cline & Aider',
    heroSlug: 'cline',
    whySwitch:
      'Bring your own local or API model (Qwen Coder, DeepSeek, Claude, GPT) with explicit file/terminal diffs, git auto-commits, and zero IDE vendor lock-in.',
    tradeOff: 'Token usage and local model speed depend directly on your chosen inference backend.',
  },
  {
    proprietary: 'Midjourney / DALL·E / Runway',
    category: 'Image & Video Generation',
    openSourceHero: 'ComfyUI + Wan2.1',
    heroSlug: 'comfyui',
    whySwitch:
      'Node-level control over Flux, SDXL, ControlNet, LoRAs, and Wan2.1 video diffusion locally with zero content moderation queues or monthly generation caps.',
    tradeOff: 'Steeper learning curve for node graphs and requires 8GB–24GB+ NVIDIA/Apple VRAM for fast generation.',
  },
  {
    proprietary: 'ElevenLabs / OpenAI TTS',
    category: 'Voice Synthesis (TTS)',
    openSourceHero: 'Kokoro-FastAPI',
    heroSlug: 'kokoro-fastapi',
    whySwitch:
      '82M-parameter Apache-2.0 neural TTS delivering natural multi-voice speech through an OpenAI-compatible /v1/audio/speech API even on modest hardware.',
    tradeOff: 'Fewer niche regional accents and voice cloning presets compared to large commercial voice marketplaces.',
  },
  {
    proprietary: 'Deepgram / Whisper Cloud API',
    category: 'Speech-to-Text (ASR)',
    openSourceHero: 'whisper.cpp',
    heroSlug: 'whisper-cpp',
    whySwitch:
      'Zero-dependency C/C++ GGML inference for OpenAI Whisper models on CPU, Apple Silicon Metal, or CUDA — ideal for offline transcription without uploading audio.',
    tradeOff: 'Real-time streaming speaker diarization requires pairing with extra VAD or diarization pipelines.',
  },
  {
    proprietary: 'Pinecone Serverless / Managed Vector DBs',
    category: 'Vector Search & RAG Storage',
    openSourceHero: 'Qdrant & pgvector',
    heroSlug: 'qdrant',
    whySwitch:
      'Store billions of embeddings with rich JSON payload filtering, sparse+dense hybrid search, quantization, and predictable infrastructure costs.',
    tradeOff: 'You manage backups, replication, and cluster sizing unless using managed cloud tiers.',
  },
  {
    proprietary: 'Zapier AI / Closed Agent SaaS',
    category: 'Visual AI Workflows & LLMOps',
    openSourceHero: 'Dify',
    heroSlug: 'dify',
    whySwitch:
      'Visual workflow canvas combining prompt engineering, RAG pipelines, agent tools, and API publishing inside your own VPC.',
    tradeOff: 'Multi-tenant SaaS resale requires reviewing Dify Open Source License boundaries.',
  },
  {
    proprietary: 'LangSmith / Closed LLM Observability',
    category: 'LLM Tracing & Evaluation',
    openSourceHero: 'Langfuse + Promptfoo',
    heroSlug: 'langfuse',
    whySwitch:
      'MIT-licensed OpenTelemetry-compatible prompt tracing, cost/latency analytics, and CI/CD red-teaming without leaking production prompts to third parties.',
    tradeOff: 'Self-hosting full Langfuse stack uses Postgres + ClickHouse + Redis/S3 in v3 deployments.',
  },
  {
    proprietary: 'Unstructured Enterprise / Paid Scrapers',
    category: 'Document & Web Ingestion',
    openSourceHero: 'Docling + Crawl4AI',
    heroSlug: 'docling',
    whySwitch:
      'Convert complex multi-column PDFs, tables, DOCX, and JavaScript-heavy web pages into structured Markdown/JSON locally for RAG pipelines.',
    tradeOff: 'Heavy scanned-PDF OCR batches still benefit from GPU acceleration.',
  },
];
