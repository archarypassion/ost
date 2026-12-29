export const CHAT_UIS_DEMOS_TOOLS = [
  {
    id: 'open-webui',
    slug: 'open-webui',
    name: 'Open WebUI',
    tagline: 'Feature-rich, self-hosted ChatGPT-style web interface supporting Ollama, vLLM, OpenAI APIs, and built-in RAG.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'Open WebUI',
    releaseYear: 2023,
    license: 'Open WebUI License',
    licenseType: 'Source-Available',
    primaryLanguage: 'Python / Svelte',
    techStack: ['Python', 'FastAPI', 'SvelteKit', 'Ollama', 'Chroma/PGVector', 'SQLite/PostgreSQL'],
    deployment: ['Docker', 'Python (`pip install open-webui`)', 'Kubernetes'],
    replaces: 'ChatGPT Plus / ChatGPT Team ($20–$30/user/mo)',
    website: 'https://openwebui.com',
    githubRepo: 'https://github.com/open-webui/open-webui',
    docsUrl: 'https://docs.openwebui.com',
    huggingfaceUrl: 'https://huggingface.co/spaces',
    huggingfaceIntegration:
      'Connects directly to Ollama `hf.co` models, Hugging Face TGI, vLLM, or Hugging Face Inference Providers, plus supports local Hugging Face embedding models for its RAG pipeline.',
    supportedFormats: ['Ollama API', 'OpenAI REST API', 'Markdown/LaTeX/Mermaid', 'PDF/DOCX/URL RAG', 'Open WebUI Pipelines'],
    hardwareRequirements: {
      cpu: 'Any modern x86_64 or ARM64 server/PC',
      ram: '4 GB+ RAM for the UI container (model inference runs in Ollama/vLLM)',
      vram: 'Depends on backend inference engine',
      gpuSupport: 'Optional (uses CUDA if running bundled Ollama image or local embeddings)',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install open-webui && open-webui serve',
    dockerCommand: 'docker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway -v open-webui:/app/backend/data --name open-webui ghcr.io/open-webui/open-webui:main',
    codeExample: `# One-line Docker launch connected to local Ollama
docker run -d -p 3000:8080 \\
  -e OLLAMA_BASE_URL=http://host.docker.internal:11434 \\
  -v open-webui:/app/backend/data \\
  ghcr.io/open-webui/open-webui:main`,
    shortDescription:
      'The most popular self-hosted ChatGPT UI for teams and homelabs, complete with user roles, document RAG, voice, and Python tools.',
    fullDescription:
      'Open WebUI delivers a polished, multi-user chat experience on top of self-hosted LLMs. Out of the box, it connects to both Ollama and any OpenAI-compatible server (vLLM, SGLang, LiteLLM, TGI, LocalAI), letting users switch between local and cloud models in a single conversation.\n\nBeyond chat, it includes built-in document/web RAG (`#` mentions), custom Python Pipelines/Functions, multi-model side-by-side comparison, voice input/output, and role-based access control for teams.',
    architectureHighlights:
      'SvelteKit SPA frontend backed by a Python FastAPI server managing auth, chat history, vector RAG indexing, and extensible Python function/filter plugins.',
    features: [
      'ChatGPT-grade UI with Markdown, LaTeX, Mermaid diagrams, and code artifacts',
      'Built-in hybrid RAG for chatting with uploaded PDFs, docs, and live web pages',
      'Multi-user authentication, RBAC permissions, and model access controls',
      'Supports simultaneous Ollama + OpenAI/vLLM/LiteLLM endpoints',
      'Voice chat mode and Python extension Functions/Pipelines',
    ],
    useCases: [
      'Deploying a private internal ChatGPT portal for an engineering team or company',
      'Providing a friendly browser frontend over local Ollama/vLLM homelab GPUs',
      'Side-by-side benchmarking of two open-weights Hugging Face models on the same prompt',
    ],
    pros: [
      'Polished UX that non-technical team members immediately understand',
      'Batteries-included RAG, web search, and RBAC in a single Docker container',
    ],
    limitations: [
      'Uses the Open WebUI License (custom source-available terms with branding restrictions for larger/commercial deployments — review license before rebranding)',
    ],
    faqs: [
      {
        q: 'Can Open WebUI connect to both local Ollama and cloud APIs?',
        a: 'Yes, you can configure local Ollama/vLLM servers and cloud OpenAI/LiteLLM endpoints simultaneously and assign access per user group.',
      },
      {
        q: 'Is Open WebUI MIT licensed?',
        a: 'No — check the `LICENSE` file carefully: Open WebUI uses a custom Open WebUI License with branding retention conditions for larger/commercial deployments.',
      },
    ],
  },
  {
    id: 'anything-llm',
    slug: 'anything-llm',
    name: 'AnythingLLM',
    tagline: 'All-in-one private desktop and Docker AI workspace with built-in RAG, agents, and MCP support.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'Mintplex Labs',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'JavaScript / Node.js',
    techStack: ['Node.js', 'React', 'LanceDB', 'SQLite/PostgreSQL', 'Electron', 'Docker'],
    deployment: ['Desktop App (Win/Mac/Linux)', 'Docker'],
    replaces: 'ChatGPT Custom GPTs, NotebookLM, SaaS Knowledge Bots',
    website: 'https://anythingllm.com',
    githubRepo: 'https://github.com/Mintplex-Labs/anything-llm',
    docsUrl: 'https://docs.anythingllm.com',
    huggingfaceUrl: 'https://huggingface.co/docs',
    huggingfaceIntegration:
      'Supports Hugging Face Inference Endpoints, local Ollama/llama.cpp GGUF models, and local open-source Hugging Face embedding/reranker models out of the box.',
    supportedFormats: ['PDF', 'DOCX', 'TXT', 'CSV', 'Web URLs', 'LanceDB / Qdrant / Chroma / PGVector'],
    hardwareRequirements: {
      cpu: 'Modern Windows, macOS, or Linux machine',
      ram: '8 GB+ RAM recommended',
      vram: 'Optional (includes built-in desktop CPU/GPU model runner or connects to Ollama/vLLM)',
      gpuSupport: 'Optional GPU via built-in runtime or external Ollama/vLLM',
      difficulty: 'Beginner',
    },
    installCommand: 'docker pull mintplexlabs/anythingllm',
    dockerCommand: 'docker run -d -p 3001:3001 -v anythingllm:/app/server/storage --name anythingllm mintplexlabs/anythingllm',
    codeExample: `# Run AnythingLLM with persistent Docker storage on port 3001
docker run -d -p 3001:3001 \\
  -v $HOME/anythingllm:/app/server/storage \\
  -e STORAGE_DIR="/app/server/storage" \\
  mintplexlabs/anythingllm`,
    shortDescription:
      'MIT-licensed desktop and Docker AI workspace that turns folders of PDFs and docs into isolated RAG workspaces and agent tools.',
    fullDescription:
      'AnythingLLM is designed to make private document RAG and AI agents effortless without stitching together separate vector databases, chunkers, and UIs. Available both as a zero-config Desktop application and a multi-user Docker server, it organizes knowledge into clean "Workspaces" so documents never leak across projects.\n\nIt bundles LanceDB by default (or connects to Qdrant, Chroma, Milvus, or pgvector), includes built-in no-code agent skills and MCP tool support, and lets you embed chat widgets straight onto external websites.',
    architectureHighlights:
      'Node.js + React workspace app with modular LLM/embedder/vector-DB adapters, document collector microservice, and built-in Electron desktop packaging.',
    features: [
      'MIT-licensed full-stack workspace (Desktop app + multi-user Docker server)',
      'Zero-setup built-in LanceDB vector store or pluggable Qdrant/Chroma/pgvector',
      'Workspace-scoped document isolation prevents cross-client data mixing',
      'Built-in `@agent` skills, web browsing, SQL querying, and MCP server support',
      'Embeddable website chat widget and REST developer API',
    ],
    useCases: [
      'Chatting privately with client PDFs and contracts on a laptop without cloud uploads',
      'Running a team knowledge base backed by local Ollama/vLLM and Qdrant',
      'Deploying an embeddable AI support widget using open-weights models',
    ],
    pros: [
      'Truly permissive MIT license for commercial and white-label deployments',
      'Works immediately on desktop with zero Docker or database setup',
    ],
    limitations: [
      'Highly customized multi-step code agents are better served by LangGraph or Cline',
    ],
    faqs: [
      {
        q: 'Can AnythingLLM run 100% offline?',
        a: 'Yes. Its Desktop version includes a local LLM and local embedding runner so documents never leave your machine.',
      },
    ],
  },
  {
    id: 'librechat',
    slug: 'librechat',
    name: 'LibreChat',
    tagline: 'MIT-licensed multi-provider self-hosted AI chat platform with Agents, Code Interpreter, Artifacts, and MCP.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'Danny Avila & community',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'TypeScript / JavaScript',
    techStack: ['Node.js', 'React', 'MongoDB', 'Meilisearch', 'Docker', 'MCP'],
    deployment: ['Docker Compose', 'Kubernetes'],
    replaces: 'ChatGPT Enterprise, Poe, Multi-Model SaaS Portals',
    website: 'https://www.librechat.ai',
    githubRepo: 'https://github.com/danny-avila/LibreChat',
    docsUrl: 'https://www.librechat.ai/docs',
    huggingfaceUrl: 'https://www.librechat.ai/docs/configuration/librechat_yaml/ai_endpoints',
    huggingfaceIntegration:
      'Connects seamlessly via `librechat.yaml` custom OpenAI-compatible endpoints to Hugging Face Inference Endpoints, TGI, vLLM, and Ollama.',
    supportedFormats: ['OpenAI', 'Anthropic', 'Google', 'Ollama/vLLM/HF custom endpoints', 'MCP servers', 'RAG API'],
    hardwareRequirements: {
      cpu: 'Any x86_64 or ARM64 server',
      ram: '2 GB–4 GB+ RAM (runs alongside MongoDB + optional Meilisearch/RAG)',
      vram: 'None (delegates inference to external APIs or local vLLM/Ollama)',
      gpuSupport: 'N/A (Chat orchestration platform)',
      difficulty: 'Intermediate',
    },
    installCommand: 'git clone https://github.com/danny-avila/LibreChat.git && cd LibreChat && docker compose up -d',
    dockerCommand: 'docker compose up -d',
    codeExample: `# Example librechat.yaml custom endpoint for local vLLM / Hugging Face TGI
endpoints:
  custom:
    - name: "HuggingFace-vLLM"
      apiKey: "user_provided"
      baseURL: "http://host.docker.internal:8000/v1"
      models:
        default: ["Qwen/Qwen2.5-7B-Instruct"]`,
    shortDescription:
      'Enterprise-ready MIT open-source ChatGPT clone featuring OAuth2/SSO, MCP tools, React Artifacts, and multi-provider routing.',
    fullDescription:
      'LibreChat is built for teams and power users who want a single MIT-licensed chat portal across every AI provider. Its interface mirrors modern features like branched conversations, interactive React/HTML Artifacts, Code Interpreter sandboxes, and Model Context Protocol (MCP) tool servers.\n\nWith built-in OAuth2/OIDC/LDAP login, conversation search via Meilisearch, and flexible `librechat.yaml` custom endpoints, enterprises routinely deploy LibreChat in front of internal vLLM/TGI Hugging Face models alongside cloud APIs.',
    architectureHighlights:
      'TypeScript/Node.js backend + React frontend using MongoDB for conversation trees, optional Meilisearch full-text search, and pluggable RAG/Code-Interpreter microservices.',
    features: [
      'MIT license suitable for unrestricted internal enterprise deployment',
      'Interactive React/HTML Artifacts, Code Interpreter, and conversation branching',
      'Native Model Context Protocol (MCP) support and no-code Agent builder',
      'Enterprise auth: OAuth2, OpenID Connect, LDAP, and per-user API key vaults',
      'Custom `librechat.yaml` endpoints for Ollama, vLLM, LiteLLM, and Hugging Face TGI',
    ],
    useCases: [
      'Enterprise internal AI workspace uniting SSO login with self-hosted vLLM models',
      'Power-user multi-provider portal comparing Claude, OpenAI, and open models in one place',
    ],
    pros: [
      'True MIT license with enterprise SSO/OIDC and strong MCP support',
      'Supports conversation presets, forks, and React Artifacts',
    ],
    limitations: [
      'Docker Compose stack involves multiple services (Node, MongoDB, Meilisearch/RAG)',
    ],
    faqs: [
      {
        q: 'Can LibreChat work with local open-weights models?',
        a: 'Yes, add any Ollama, vLLM, or Hugging Face TGI URL under `endpoints.custom` in `librechat.yaml`.',
      },
    ],
  },
  {
    id: 'jan',
    slug: 'jan',
    name: 'Jan',
    tagline: '100% offline open-source desktop ChatGPT alternative with built-in model hub and local API server.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'Menlo Research (janhq)',
    releaseYear: 2023,
    license: 'AGPL-3.0',
    licenseType: 'Copyleft',
    primaryLanguage: 'TypeScript / C++',
    techStack: ['TypeScript', 'React', 'Electron/Tauri', 'llama.cpp', 'GGUF', 'OpenAI API'],
    deployment: ['Windows', 'macOS', 'Linux Desktop'],
    replaces: 'ChatGPT Desktop App',
    website: 'https://jan.ai',
    githubRepo: 'https://github.com/janhq/jan',
    docsUrl: 'https://jan.ai/docs',
    huggingfaceUrl: 'https://huggingface.co/models?library=gguf',
    huggingfaceIntegration:
      'Built-in Model Hub pulls curated GGUF models directly from Hugging Face repositories and supports pasting any Hugging Face GGUF repo URL to download and run locally.',
    supportedFormats: ['GGUF', 'OpenAI REST API (localhost:1337)', 'Remote API bridges'],
    hardwareRequirements: {
      cpu: 'Modern Windows, macOS, or Linux desktop',
      ram: '8 GB minimum (16–32 GB recommended)',
      vram: 'Optional (automatic CUDA/Vulkan/Metal GPU acceleration)',
      gpuSupport: 'Apple Metal, NVIDIA CUDA, Vulkan',
      difficulty: 'Beginner',
    },
    installCommand: 'winget install Jan.Jan',
    dockerCommand: 'docker pull ghcr.io/janhq/jan:latest',
    codeExample: `# Import any Hugging Face GGUF model inside Jan Hub UI
# Or query Jan's built-in local OpenAI server (port 1337):
curl http://localhost:1337/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"llama3.2-3b-instruct","messages":[{"role":"user","content":"Hello offline!"}]}'`,
    shortDescription:
      'Clean offline-first desktop AI app that stores all chats locally and exposes a built-in OpenAI-compatible local API server.',
    fullDescription:
      'Jan turns your personal Mac, Windows, or Linux computer into a self-contained AI workstation without Docker or terminal setup. Install the native desktop app, click download on a quantized Llama, Qwen, or DeepSeek model from Hugging Face, and start chatting completely offline.\n\nAll threads, preferences, and downloaded models reside in plain files inside your local `~/jan` folder, and Jan includes a one-click local API server on port 1337 so external apps can reuse the loaded model.',
    architectureHighlights:
      'Desktop UI paired with an embedded `cortex` / `llama.cpp` inference engine, local filesystem storage, and extensible hardware acceleration plugins.',
    features: [
      'Zero-setup desktop installer for macOS, Windows, and Linux',
      'Direct Hugging Face GGUF model discovery and import inside the app',
      '100% local file-based chat history (no account, no cloud sync required)',
      'Built-in OpenAI-compatible local API server (`localhost:1337`)',
    ],
    useCases: [
      'Non-technical users wanting an offline ChatGPT desktop app without CLI commands',
      'Testing Hugging Face GGUF models quickly on laptops with clean hardware monitors',
    ],
    pros: [
      'Polished native desktop UX with built-in Hugging Face GGUF imports',
      'Completely local storage and zero account sign-up',
    ],
    limitations: [
      'AGPL-3.0 license requires copyleft compliance if modifying and hosting over a network',
      'Focused on single-user desktop rather than multi-user team servers',
    ],
    faqs: [
      {
        q: 'Can Jan import any GGUF model from Hugging Face?',
        a: 'Yes, paste a Hugging Face GGUF repository link directly into Jan’s Hub search to fetch and run it locally.',
      },
    ],
  },
  {
    id: 'gradio',
    slug: 'gradio',
    name: 'Gradio',
    tagline: 'Build and share interactive web apps and APIs for machine learning models in pure Python.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'Hugging Face (gradio-app)',
    releaseYear: 2019,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'FastAPI', 'Svelte', 'WebSockets', 'Hugging Face Spaces'],
    deployment: ['Python Library', 'Hugging Face Spaces', 'Docker', 'FastAPI mount'],
    replaces: 'Custom React/Flask Boilerplate for ML Prototypes',
    website: 'https://www.gradio.app',
    githubRepo: 'https://github.com/gradio-app/gradio',
    docsUrl: 'https://www.gradio.app/docs',
    huggingfaceUrl: 'https://huggingface.co/spaces',
    huggingfaceIntegration:
      'Maintained by Hugging Face as the primary UI engine behind hundreds of thousands of Hugging Face Spaces; includes `gr.load()` for Space/Inference wrappers and `gradio_client`.',
    supportedFormats: ['ChatInterface', 'Blocks', 'Text/Image/Audio/Video/3D components', 'REST/MCP endpoints'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '512 MB+ (plus whatever model runs inside callbacks)',
      vram: 'Depends on wrapped ML model',
      gpuSupport: 'Runs on CPU or ZeroGPU/CUDA in Hugging Face Spaces',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install gradio',
    dockerCommand: 'docker run -p 7860:7860 -it python:3.11-slim bash -c "pip install gradio && python3"',
    codeExample: `import gradio as gr

def respond(message, history):
    return f"Echo from open-source AI UI: {message}"

gr.ChatInterface(fn=respond, type="messages", title="AI Demo").launch()`,
    shortDescription:
      'Hugging Face’s Python framework powering interactive AI demos, multimodal interfaces, and Hugging Face Spaces.',
    fullDescription:
      'Gradio is the fastest way in Python to wrap an open-source model—whether text, diffusion image, audio synthesis, video, or 3D—into a shareable browser interface with an automatic REST & Python/JS client API.\n\nMaintained by Hugging Face, Gradio powers the vast majority of Hugging Face Spaces and major open-source AI apps like Automatic1111 and LLaMA-Factory. With `gr.Blocks`, `gr.ChatInterface`, and streaming support, prototypes scale from 5-line demos to multi-tab production apps.',
    architectureHighlights:
      'FastAPI backend with asynchronous request queuing, WebSocket/SSE streaming, and declarative Svelte UI components auto-exposing typed `/api` and MCP schemas.',
    features: [
      'Create chatbots in 5 lines with `gr.ChatInterface` and streaming generators',
      'Multimodal native components for audio, video, images, DataFrames, and 3D meshes',
      'Every Gradio app automatically exposes Python (`gradio_client`) and JS client APIs',
      'One-command deployment onto Hugging Face Spaces (`gradio deploy`)',
    ],
    useCases: [
      'Publishing live interactive demos of open-weights models on Hugging Face Spaces',
      'Building internal human-evaluation and RLHF labeling interfaces in Python',
      'Turning fine-tuned models into shareable stakeholder prototypes in minutes',
    ],
    pros: [
      'Zero HTML/CSS/React required to ship rich multimodal AI web apps',
      'First-class Hugging Face Spaces hosting and `ZeroGPU` integration',
    ],
    limitations: [
      'Complex custom SaaS marketing layouts are better built in Next.js/React calling a backend API',
    ],
    faqs: [
      {
        q: 'Can I mount Gradio inside an existing FastAPI server?',
        a: 'Yes, use `gr.mount_gradio_app(fastapi_app, blocks, path="/ui")` cleanly in production.',
      },
    ],
  },
  {
    id: 'oobabooga-textgen',
    slug: 'oobabooga-textgen',
    name: 'Text Generation WebUI',
    tagline: 'Modular power-user web UI for running and testing open-weights LLMs across llama.cpp, Transformers, and ExLlama.',
    sector: 'AI Chat UIs & App Builders',
    sectorSlug: 'chat-uis-demos',
    maintainer: 'oobabooga & community',
    releaseYear: 2023,
    license: 'AGPL-3.0',
    licenseType: 'Copyleft',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Gradio', 'llama.cpp', 'Transformers', 'ExLlamaV2/V3', 'OpenAI API'],
    deployment: ['Local Installer', 'Python', 'Docker'],
    replaces: 'Closed Playground Consoles',
    website: 'https://github.com/oobabooga/textgen',
    githubRepo: 'https://github.com/oobabooga/textgen',
    docsUrl: 'https://github.com/oobabooga/textgen/wiki',
    huggingfaceUrl: 'https://huggingface.co/models',
    huggingfaceIntegration:
      'Includes a built-in Hugging Face Model Downloader tab (`download-model.py`) supporting one-click downloads of Safetensors, EXL2, and GGUF checkpoints directly from Hub repo IDs.',
    supportedFormats: ['GGUF', 'Safetensors', 'EXL2', 'GPTQ', 'AWQ', 'LoRA switching'],
    hardwareRequirements: {
      cpu: 'Windows, Linux, or macOS',
      ram: '16–32 GB+ RAM',
      vram: '6 GB–24 GB+ GPU (or CPU via llama.cpp backend)',
      gpuSupport: 'NVIDIA CUDA, AMD ROCm, Apple Metal, Intel Arc, CPU',
      difficulty: 'Intermediate',
    },
    installCommand: 'git clone https://github.com/oobabooga/textgen && cd textgen && python start_linux.py',
    dockerCommand: 'docker run --gpus all -p 7860:7860 -p 5000:5000 ghcr.io/oobabooga/textgen:latest',
    codeExample: `# Download any Hugging Face model straight from CLI into textgen
python download-model.py Qwen/Qwen2.5-7B-Instruct

# Start WebUI + OpenAI-compatible API extension on port 5000
python server.py --api`,
    shortDescription:
      'Swiss-army-knife local LLM workbench with granular sampler controls, multi-loader support (llama.cpp, ExLlama, Transformers), and extensions.',
    fullDescription:
      'Known widely across the local LLM community as "oobabooga", Text Generation WebUI gives power users total control over model loaders and sampling mathematics. Rather than locking you into one runtime, it lets you switch between `llama.cpp` (GGUF), `ExLlama` (ultra-fast EXL2/GPTQ on NVIDIA GPUs), and `Transformers` (Safetensors/bitsandbytes) from one interface.\n\nIt exposes deep knobs—min-p, DRY sampling, mirostat, dynamic temperature, character personas, LoRA hot-swapping, and multimodal/TTS extensions—plus a built-in OpenAI-compatible API server.',
    architectureHighlights:
      'Extensible Python/Gradio server wrapping multiple inference loaders (`llama.cpp`, `transformers`, `exllamav2/v3`), custom sampler pipeline, and modular extension hooks.',
    features: [
      'Multi-engine model loader supporting GGUF, EXL2, AWQ, GPTQ, and Hugging Face Safetensors',
      'Deep sampler controls (Min-P, Top-K, DRY, XTC, Mirostat, GBNF grammars)',
      'Built-in Hugging Face Hub downloader UI and CLI script',
      'Chat, Instruct, and raw Notebook text-completion modes plus character cards',
      'OpenAI-compatible REST API (`--api`) for external apps',
    ],
    useCases: [
      'Experimenting closely with sampler settings, prompt formats, and LoRAs on local GPUs',
      'Running ultra-fast EXL2 quantized models via ExLlama alongside GGUF models',
      'Creative writing, roleplay, and raw base-model text completion workflows',
    ],
    pros: [
      'Unmatched fine-grained sampler and multi-loader control',
      'Supports base-model notebook completion mode unlike pure chat apps',
    ],
    limitations: [
      'AGPL-3.0 licensed; multi-user enterprise features are weaker than LibreChat or Open WebUI',
    ],
    faqs: [
      {
        q: 'Why does oobabooga support multiple model loaders?',
        a: 'Different formats excel on different hardware: GGUF (`llama.cpp`) is great for CPU/Apple/hybrid VRAM, EXL2 (`ExLlama`) gives top speed on NVIDIA GPUs, and `Transformers` supports cutting-edge Hugging Face architectures.',
      },
    ],
  },
];
