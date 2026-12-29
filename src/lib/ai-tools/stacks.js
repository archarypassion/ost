export const AI_CURATED_STACKS = [
  {
    id: 'local-private-chatgpt',
    title: '100% Private Local ChatGPT Stack',
    tagline:
      'Run open-weights Hugging Face / GGUF models on your own laptop or server with a full web workspace and zero cloud calls.',
    audience: 'Developers, privacy-conscious teams, homelabs',
    tools: [
      { slug: 'ollama', name: 'Ollama', role: 'Local GGUF model runtime & REST API' },
      { slug: 'open-webui', name: 'Open WebUI', role: 'ChatGPT-style interface, auth & built-in RAG' },
      { slug: 'docling', name: 'Docling', role: 'Clean PDF/DOCX parsing into RAG Markdown' },
      { slug: 'qdrant', name: 'Qdrant', role: 'High-speed local vector similarity database' },
    ],
  },
  {
    id: 'huggingface-finetuning-pipeline',
    title: 'Hugging Face Fine-Tuning & Deployment Stack',
    tagline:
      'Load open-weights models, fine-tune 2x faster with QLoRA/DPO, and serve in production with continuous batching.',
    audience: 'ML engineers & AI researchers',
    tools: [
      { slug: 'datasets', name: 'Hugging Face Datasets', role: 'Arrow-backed training dataset curation & streaming' },
      { slug: 'unsloth', name: 'Unsloth', role: 'Memory-efficient LoRA/QLoRA & GRPO training' },
      { slug: 'trl', name: 'Hugging Face TRL', role: 'SFT, DPO & reinforcement learning alignment' },
      { slug: 'vllm', name: 'vLLM', role: 'PagedAttention high-throughput OpenAI-compatible serving' },
    ],
  },
  {
    id: 'production-rag-agents',
    title: 'Production RAG, Agents & Observability Stack',
    tagline:
      'Build stateful multi-step AI agents backed by reliable web/PDF ingestion, tracing, and automated regression tests.',
    audience: 'Full-stack AI product teams',
    tools: [
      { slug: 'crawl4ai', name: 'Crawl4AI', role: 'Async JavaScript web crawling to clean Markdown' },
      { slug: 'langgraph', name: 'LangGraph', role: 'Stateful agent loops with human-in-the-loop checkpoints' },
      { slug: 'litellm', name: 'LiteLLM', role: 'Unified gateway, fallbacks & budget enforcement' },
      { slug: 'langfuse', name: 'Langfuse', role: 'Open-source prompt tracing & latency/cost analytics' },
      { slug: 'ragas', name: 'Ragas', role: 'Faithfulness & context-recall RAG evaluation' },
    ],
  },
  {
    id: 'local-multimodal-studio',
    title: 'Local Image, Video & Voice AI Studio',
    tagline:
      'Generate images, videos, speech, and transcriptions completely offline using Hugging Face Diffusers and local runtimes.',
    audience: 'Creative technologists, indie builders & media teams',
    tools: [
      { slug: 'comfyui', name: 'ComfyUI', role: 'Node-based Flux, SDXL & Wan2.1 video workflows' },
      { slug: 'diffusers', name: 'Hugging Face Diffusers', role: 'Python diffusion pipelines & custom schedulers' },
      { slug: 'whisper-cpp', name: 'whisper.cpp', role: 'Ultra-fast local speech-to-text transcription' },
      { slug: 'kokoro-fastapi', name: 'Kokoro-FastAPI', role: 'Lightweight Apache-2.0 neural text-to-speech API' },
    ],
  },
];
