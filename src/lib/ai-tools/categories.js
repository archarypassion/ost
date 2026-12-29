export const AI_SECTORS = [
  {
    id: 'all',
    slug: 'all',
    name: 'All Open-Source AI Tools',
    shortName: 'All Tools',
    description:
      'Complete curated registry of 50 open-source AI engines, Hugging Face libraries, agents, RAG pipelines, fine-tuning suites, and multimodal models.',
  },
  {
    id: 'inference-gateways',
    slug: 'inference-gateways',
    name: 'Local LLM Inference & Gateways',
    shortName: 'Inference & Gateways',
    description:
      'High-throughput serving engines, GGUF/quantized local runtimes, and OpenAI-compatible API routers for running open-weights LLMs privately.',
  },
  {
    id: 'huggingface-ecosystem',
    slug: 'huggingface-ecosystem',
    name: 'Hugging Face Ecosystem & Robotics',
    shortName: 'Hugging Face Core',
    description:
      'Core Hugging Face open-source frameworks powering model loading, diffusion pipelines, datasets, fast tokenizers, safetensors, and robotics.',
  },
  {
    id: 'fine-tuning-optimization',
    slug: 'fine-tuning-optimization',
    name: 'Fine-Tuning & Model Optimization',
    shortName: 'Fine-Tuning & Quant',
    description:
      'LoRA, QLoRA, DPO, GRPO, and hardware quantization libraries for adapting open-weights LLMs and diffusion models on consumer or cluster GPUs.',
  },
  {
    id: 'chat-uis-demos',
    slug: 'chat-uis-demos',
    name: 'AI Chat UIs & App Builders',
    shortName: 'Chat UIs & Demos',
    description:
      'Self-hosted ChatGPT alternatives, desktop local model workspaces, and Python web UI builders powering Hugging Face Spaces.',
  },
  {
    id: 'agents-coding',
    slug: 'agents-coding',
    name: 'AI Agents & Coding Assistants',
    shortName: 'Agents & Coding',
    description:
      'Autonomous agent orchestration frameworks, visual LLMOps builders, and terminal/IDE coding assistants compatible with open-weights models.',
  },
  {
    id: 'rag-vectors',
    slug: 'rag-vectors',
    name: 'RAG, Document AI & Vector DBs',
    shortName: 'RAG & Vectors',
    description:
      'Retrieval-augmented generation frameworks, deep PDF/web ingestion pipelines, and high-performance vector databases.',
  },
  {
    id: 'multimodal-voice-vision',
    slug: 'multimodal-voice-vision',
    name: 'Image, Video & Voice AI',
    shortName: 'Image, Video & Voice',
    description:
      'Node-based image/video diffusion workflows, open-weights video generation, local speech recognition (ASR), and neural text-to-speech (TTS).',
  },
  {
    id: 'observability-eval',
    slug: 'observability-eval',
    name: 'LLM Observability & Evaluation',
    shortName: 'Observability & Eval',
    description:
      'Open-source tracing, prompt management, red-teaming security scanners, and automated RAG/agent evaluation suites.',
  },
];

export function getSectorBySlug(slug) {
  return AI_SECTORS.find((s) => s.slug === slug) || null;
}
