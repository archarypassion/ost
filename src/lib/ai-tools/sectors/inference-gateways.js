export const INFERENCE_GATEWAYS_TOOLS = [
  {
    id: 'ollama',
    slug: 'ollama',
    name: 'Ollama',
    tagline: 'Run open-weights LLMs and vision models locally with one command and an OpenAI-compatible API.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'Ollama',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Go',
    techStack: ['Go', 'C/C++', 'llama.cpp', 'GGUF', 'CUDA', 'Metal', 'ROCm'],
    deployment: ['macOS', 'Linux', 'Windows', 'Docker'],
    replaces: 'OpenAI API, Cloud LLM Subscriptions',
    website: 'https://ollama.com',
    githubRepo: 'https://github.com/ollama/ollama',
    docsUrl: 'https://github.com/ollama/ollama/tree/main/docs',
    huggingfaceUrl: 'https://huggingface.co/docs/hub/ollama',
    huggingfaceIntegration:
      'Supports pulling and running thousands of GGUF quantized models hosted directly on Hugging Face Hub using `ollama run hf.co/{username}/{repo}`.',
    supportedFormats: ['GGUF', 'Safetensors import', 'Modelfile', 'OpenAI REST API (/v1)'],
    hardwareRequirements: {
      cpu: 'Modern x86_64 or Apple Silicon CPU',
      ram: '8 GB minimum (16–32 GB recommended for 7B–14B models)',
      vram: 'Optional (CPU offload supported); 6–12 GB+ GPU speeds up inference dramatically',
      gpuSupport: 'NVIDIA CUDA, Apple Metal, AMD ROCm, Intel Arc',
      difficulty: 'Beginner',
    },
    installCommand: 'curl -fsSL https://ollama.com/install.sh | sh',
    dockerCommand: 'docker run -d -v ollama:/root/.ollama -p 11434:11434 --name ollama ollama/ollama',
    codeExample: `# Run a Hugging Face GGUF model directly in Ollama
ollama run hf.co/Qwen/Qwen2.5-7B-Instruct-GGUF

# Call the local OpenAI-compatible endpoint
curl http://localhost:11434/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"qwen2.5:7b","messages":[{"role":"user","content":"Explain LoRA"}]}'`,
    shortDescription:
      'The easiest local LLM runner for pulling GGUF models, managing Modelfiles, and exposing a local REST API.',
    fullDescription:
      'Ollama packages quantized open-weights model execution, automatic hardware acceleration, and model lifecycle management into a single cross-platform binary. Built atop llama.cpp and a Go server daemon, it handles GPU layer offloading, context window configuration, and structured JSON/tool calling out of the box.\n\nBecause Ollama exposes both its native `/api/generate` endpoints and OpenAI-compatible `/v1/chat/completions` routes on port 11434, developers can plug it straight into Open WebUI, Cline, LangChain, or custom apps without rewriting application code.',
    architectureHighlights:
      'Daemonized Go server orchestrating llama.cpp runner subprocesses, smart GPU VRAM allocation, model keep-alive caching, and direct OCI/Hugging Face Hub GGUF manifest streaming.',
    features: [
      'Single-command execution for Llama, Qwen, DeepSeek, Gemma, and Mistral weights',
      'Native `hf.co/...` support to pull any compatible GGUF repository from Hugging Face Hub',
      'OpenAI-compatible `/v1/chat/completions` and `/v1/embeddings` endpoints',
      'Declarative `Modelfile` syntax for custom system prompts, parameters, and GGUF/Safetensors imports',
      'Automatic multi-GPU splitting and Apple Silicon Unified Memory acceleration',
    ],
    useCases: [
      'Running private coding assistants and chat UIs completely offline on laptops',
      'Powering local RAG prototypes before deploying to cluster GPUs',
      'Swapping Hugging Face community quantizations during prompt benchmarking',
    ],
    pros: [
      'Fastest setup experience (minutes from install to working API)',
      'Seamless Hugging Face GGUF pulling without manual file downloads',
      'Huge ecosystem compatibility across IDEs, agents, and WebUIs',
    ],
    limitations: [
      'Less suited than vLLM or SGLang for high-concurrency multi-user production traffic',
      'Primarily optimized around GGUF models rather than native FP8 Safetensors tensor parallelism',
    ],
    faqs: [
      {
        q: 'Can Ollama run models directly from Hugging Face?',
        a: 'Yes. Any public GGUF repository on Hugging Face Hub can be run via `ollama run hf.co/<user>/<model-repo>`.',
      },
      {
        q: 'Does Ollama send telemetry or prompts to the cloud?',
        a: 'No. Inference runs 100% locally on your CPU or GPU, and once weights are downloaded you can disconnect from the internet completely.',
      },
      {
        q: 'When should I pick Ollama vs vLLM?',
        a: 'Use Ollama for single-user laptops, homelabs, and fast local dev. Switch to vLLM or SGLang when serving many concurrent users on data-center GPUs.',
      },
    ],
  },
  {
    id: 'vllm',
    slug: 'vllm',
    name: 'vLLM',
    tagline: 'High-throughput, memory-efficient LLM serving engine powered by PagedAttention.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'vLLM Project',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / C++ / CUDA',
    techStack: ['Python', 'PyTorch', 'CUDA', 'PagedAttention', 'FlashAttention', 'Ray'],
    deployment: ['Python', 'Docker', 'Kubernetes'],
    replaces: 'OpenAI API, Dedicated Commercial Inference Endpoints',
    website: 'https://docs.vllm.ai',
    githubRepo: 'https://github.com/vllm-project/vllm',
    docsUrl: 'https://docs.vllm.ai/en/latest/',
    huggingfaceUrl: 'https://huggingface.co/docs/hub/vllm',
    huggingfaceIntegration:
      'Loads Hugging Face Transformers and Safetensors checkpoints natively by repo ID (`vllm serve Qwen/Qwen2.5-7B-Instruct`) and automatically respects Hugging Face `tokenizer_config.json` chat templates.',
    supportedFormats: ['Safetensors', 'FP16/BF16', 'FP8', 'AWQ', 'GPTQ', 'BitsAndBytes', 'LoRA adapters'],
    hardwareRequirements: {
      cpu: 'Linux x86_64 (CPU-only preview exists, GPU strongly recommended)',
      ram: '16–64 GB system RAM for model loading',
      vram: '8 GB–80 GB+ NVIDIA/AMD GPU depending on model size and quantization',
      gpuSupport: 'NVIDIA CUDA (Ampere/Hopper/Ada/Blackwell), AMD ROCm, TPU, AWS Neuron',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install vllm',
    dockerCommand: 'docker run --runtime nvidia --gpus all -p 8000:8000 vllm/vllm-openai:latest --model Qwen/Qwen2.5-7B-Instruct',
    codeExample: `# Launch an OpenAI-compatible server directly from a Hugging Face repo
vllm serve Qwen/Qwen2.5-7B-Instruct --port 8000

# Python offline batch inference
from vllm import LLM, SamplingParams
llm = LLM(model="meta-llama/Llama-3.1-8B-Instruct")
outputs = llm.generate(["Summarize open-source AI in 2 lines."], SamplingParams(temperature=0.6))`,
    shortDescription:
      'Production-grade LLM inference server with PagedAttention, continuous batching, and native Hugging Face integration.',
    fullDescription:
      'vLLM is the open-source standard for serving Large Language Models at high throughput in production. Traditional inference servers waste significant GPU memory on contiguous key-value (KV) cache allocations; vLLM solves this with PagedAttention, storing KV cache in non-contiguous memory blocks much like OS virtual memory.\n\nPaired with continuous iteration-level batching, tensor parallelism across multiple GPUs, and multi-LoRA adapter serving, vLLM lets engineering teams deploy Hugging Face models behind an OpenAI-compatible server at a fraction of commercial API cost.',
    architectureHighlights:
      'PagedAttention virtualized KV-cache allocator, continuous request batching, FlashAttention / FlashInfer kernels, speculative decoding, and multi-node Ray/tensor parallelism.',
    features: [
      'Direct model loading from any Hugging Face Transformers repository',
      'PagedAttention eliminates KV-cache fragmentation for high concurrent batch sizes',
      'Multi-LoRA serving to run dozens of fine-tuned adapters on one base model',
      'Supports FP8, AWQ, GPTQ, and bitsandbytes quantization out of the box',
      'OpenAI-compatible Chat, Completions, Embeddings, and Guided JSON outputs',
    ],
    useCases: [
      'Serving self-hosted company AI portals and internal RAG backends for hundreds of users',
      'High-speed offline batch dataset generation and synthetic evaluation runs',
      'Multi-tenant LoRA deployment where each customer uses a tiny adapter over shared base weights',
    ],
    pros: [
      'Industry-leading throughput under concurrent user traffic',
      'First-class Hugging Face Safetensors & quantization support',
      'Apache-2.0 licensed with massive community & hardware vendor backing',
    ],
    limitations: [
      'Linux-first environment (Windows users typically run it inside WSL2 or Docker)',
      'Higher baseline VRAM overhead than llama.cpp for single-user desktop setups',
    ],
    faqs: [
      {
        q: 'How does vLLM integrate with Hugging Face?',
        a: 'Pass any Hugging Face model ID (such as `mistralai/Mistral-7B-Instruct-v0.3`) to `vllm serve` or `LLM()`, and vLLM downloads the Safetensors weights and tokenizer automatically.',
      },
      {
        q: 'Does vLLM support LoRA adapters trained with PEFT or Unsloth?',
        a: 'Yes. Start vLLM with `--enable-lora` and pass multiple LoRA adapter paths from local disk or Hugging Face Hub.',
      },
      {
        q: 'Can vLLM run on consumer GPUs?',
        a: 'Yes, consumer RTX 3090/4090 (24 GB VRAM) cards work well with 7B–14B BF16 or 32B AWQ/FP8 quantized models.',
      },
    ],
  },
  {
    id: 'llama-cpp',
    slug: 'llama-cpp',
    name: 'llama.cpp',
    tagline: 'Pure C/C++ LLM inference engine enabling local GGUF execution on CPUs, Apple Silicon, and GPUs.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'ggml-org (Georgi Gerganov & contributors)',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'C / C++',
    techStack: ['C++', 'GGML', 'GGUF', 'CUDA', 'Metal', 'Vulkan', 'SYCL', 'AVX/NEON'],
    deployment: ['CLI', 'C++ Library', 'macOS', 'Linux', 'Windows', 'Docker'],
    replaces: 'Cloud LLM Inference APIs',
    website: 'https://github.com/ggml-org/llama.cpp',
    githubRepo: 'https://github.com/ggml-org/llama.cpp',
    docsUrl: 'https://github.com/ggml-org/llama.cpp/tree/master/docs',
    huggingfaceUrl: 'https://huggingface.co/docs/hub/gguf',
    huggingfaceIntegration:
      'Invented the GGUF format used across Hugging Face Hub; `llama-cli` and `llama-server` include built-in `-hf user/repo` flags to fetch and run GGUF quantizations directly from Hugging Face.',
    supportedFormats: ['GGUF (Q2_K through Q8_0, IQ quants, F16, BF16)', 'Safetensors-to-GGUF converter'],
    hardwareRequirements: {
      cpu: 'Any ARM NEON, Apple Silicon, or x86_64 AVX2/AVX-512 CPU',
      ram: '4 GB–64 GB+ depending on model size and quant level',
      vram: 'Optional — supports hybrid CPU + GPU layer splitting (`-ngl`)',
      gpuSupport: 'Apple Metal, NVIDIA CUDA, AMD HIP/ROCm, Vulkan, Intel SYCL',
      difficulty: 'Intermediate',
    },
    installCommand: 'brew install llama.cpp',
    dockerCommand: 'docker run -p 8080:8080 ghcr.io/ggml-org/llama.cpp:server -hf Qwen/Qwen2.5-7B-Instruct-GGUF',
    codeExample: `# Run a Hugging Face GGUF model directly with llama-server
llama-server -hf bartowski/Llama-3.2-3B-Instruct-GGUF:Q4_K_M --port 8080

# Convert a local Hugging Face Safetensors directory into GGUF
python convert_hf_to_gguf.py ./my-hf-model --outfile model-f16.gguf`,
    shortDescription:
      'Zero-bloat C/C++ inference backbone powering Ollama, LM Studio, Jan, and edge AI deployments.',
    fullDescription:
      'llama.cpp is the foundational inference engine behind most consumer local LLM tools. Written in portable C/C++ atop the `ggml` tensor library, it runs large language and vision-language models without heavy Python or PyTorch runtime dependencies.\n\nIts 1.5-bit to 8-bit integer quantization schemes (K-quants and importance-matrix IQ quants) allow 70B+ parameter models to run on workstations or Mac Studios, while smaller 3B–8B models run smoothly even on CPU-only laptops and Raspberry Pis.',
    architectureHighlights:
      'Custom `ggml` tensor graph engine, single-file GGUF metadata+weight containers, hybrid CPU/GPU layer offloading, Vulkan/Metal/CUDA backends, and grammar-constrained JSON sampling.',
    features: [
      'Direct `-hf` flag downloads and runs GGUF models straight from Hugging Face Hub',
      'Hybrid RAM + VRAM layer splitting (`-ngl`) when models exceed GPU memory',
      'Built-in `llama-server` with WebUI and OpenAI-compatible API',
      'Includes `convert_hf_to_gguf.py` and `llama-quantize` tools for Hugging Face checkpoints',
      'Grammar/GBNF and JSON-schema constrained decoding with zero invalid outputs',
    ],
    useCases: [
      'Running LLMs on MacBooks, Windows laptops, and CPU-only edge servers',
      'Embedding lightweight C++ inference directly inside desktop or mobile apps',
      'Quantizing custom fine-tuned Hugging Face models into compact GGUF artifacts',
    ],
    pros: [
      'Unmatched hardware portability (runs almost anywhere, zero Python dependency at runtime)',
      'Fine-grained quantization (`Q4_K_M`, `IQ4_XS`, etc.) saves massive RAM/VRAM',
      'Powers dozens of downstream open-source UIs and wrappers',
    ],
    limitations: [
      'Batch throughput on multi-GPU servers trails vLLM and SGLang',
      'Command-line flags are extensive and require reading docs for optimal tuning',
    ],
    faqs: [
      {
        q: 'What is GGUF in relation to llama.cpp and Hugging Face?',
        a: 'GGUF is the binary file format created by the llama.cpp team that bundles tokenizer metadata and quantized weights in one mmap-friendly file, now first-class on Hugging Face Hub.',
      },
      {
        q: 'Do I need an NVIDIA GPU for llama.cpp?',
        a: 'No. It runs well on Apple Silicon via Metal, AMD/Intel GPUs via Vulkan/ROCm/SYCL, and pure CPUs.',
      },
      {
        q: 'How is Ollama related to llama.cpp?',
        a: 'Ollama uses llama.cpp internally as its primary execution backend while adding a friendlier model registry and Go service wrapper.',
      },
    ],
  },
  {
    id: 'sglang',
    slug: 'sglang',
    name: 'SGLang',
    tagline: 'Ultra-fast serving framework for LLMs and VLMs with RadixAttention prefix caching.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'LMSYS / SGLang Project',
    releaseYear: 2024,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / CUDA',
    techStack: ['Python', 'PyTorch', 'CUDA', 'RadixAttention', 'FlashInfer', 'Triton'],
    deployment: ['Python', 'Docker', 'Kubernetes'],
    replaces: 'Commercial Low-Latency Inference APIs',
    website: 'https://docs.sglang.ai',
    githubRepo: 'https://github.com/sgl-project/sglang',
    docsUrl: 'https://docs.sglang.ai',
    huggingfaceUrl: 'https://huggingface.co/docs/hub/sglang',
    huggingfaceIntegration:
      'Launches directly from Hugging Face model identifiers (`python -m sglang.launch_server --model-path ...`) with optimized support for Llama, Qwen, DeepSeek MoE, and vision-language models.',
    supportedFormats: ['Safetensors', 'FP8', 'AWQ', 'GPTQ', 'NVFP4', 'OpenAI REST API'],
    hardwareRequirements: {
      cpu: 'Linux x86_64',
      ram: '32 GB+ system RAM recommended',
      vram: '16 GB–80 GB+ NVIDIA or AMD GPU',
      gpuSupport: 'NVIDIA CUDA (SM80+), AMD ROCm',
      difficulty: 'Intermediate to Advanced',
    },
    installCommand: 'pip install "sglang[all]"',
    dockerCommand: 'docker run --gpus all -p 30000:30000 lmsysorg/sglang:latest python3 -m sglang.launch_server --model-path Qwen/Qwen2.5-7B-Instruct --port 30000',
    codeExample: `# Launch SGLang server from a Hugging Face model
python3 -m sglang.launch_server \\
  --model-path meta-llama/Llama-3.1-8B-Instruct \\
  --port 30000`,
    shortDescription:
      'High-speed LLM/VLM serving engine built around RadixAttention automatic KV-cache reuse and zero-overhead scheduling.',
    fullDescription:
      'Originated by researchers behind LMSYS, SGLang combines a co-designed inference runtime and structured generation DSL for workloads where prompts share prefixes—such as multi-turn agent loops, few-shot prompting, and RAG systems.\n\nIts signature RadixAttention algorithm manages KV caches in a radix tree, automatically reusing computed prefixes across requests in real time without manual cache configuration. Combined with zero-overhead CPU scheduling and compressed finite-state-machine JSON decoding, SGLang consistently ranks among the fastest engines for DeepSeek, Qwen, and Llama models.',
    architectureHighlights:
      'Radix-tree KV cache reuse across requests, decoupled zero-overhead scheduler, FlashInfer kernels, disaggregated prefill-decode serving, and DeepSeek MLA/MoE optimizations.',
    features: [
      'Automatic prefix KV-cache reuse via RadixAttention for agents and multi-turn chat',
      'Ultra-fast constrained JSON/regex decoding using jump-forward finite state machines',
      'Native support for DeepSeek MoE, Llama, Qwen, and multimodal VLMs from Hugging Face',
      'Data parallelism, tensor parallelism, and FP8 quantization at scale',
      'Drop-in OpenAI-compatible HTTP server',
    ],
    useCases: [
      'Agentic workflows where long system prompts and tool definitions repeat every turn',
      'Structured extraction pipelines needing strict JSON schema compliance at high RPS',
      'High-throughput serving of DeepSeek and Qwen open-weights models on GPU clusters',
    ],
    pros: [
      'Massive latency reduction on shared-prefix agent & RAG workloads',
      'Very strong DeepSeek/MoE and FP8 GPU kernel optimizations',
      'Clean Apache-2.0 open-source license',
    ],
    limitations: [
      'Targeted primarily at Linux + data-center/high-end GPUs, not CPU laptops',
      'Faster moving internals requiring pinned versions in production',
    ],
    faqs: [
      {
        q: 'What makes SGLang different from vLLM?',
        a: 'Both are top Apache-2.0 inference servers; SGLang is especially famous for RadixAttention automatic KV prefix caching and fast constrained JSON decoding on agent/multi-turn loops.',
      },
      {
        q: 'Does SGLang work with Hugging Face models?',
        a: 'Yes, pass any supported Hugging Face model ID directly to `--model-path` when launching the server.',
      },
    ],
  },
  {
    id: 'localai',
    slug: 'localai',
    name: 'LocalAI',
    tagline: 'Free, open-source drop-in OpenAI REST API for local LLMs, speech, audio, and image generation.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'Ettore Di Giacinto (mudler) & community',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Go / C++',
    techStack: ['Go', 'gRPC', 'llama.cpp', 'vLLM', 'Whisper.cpp', 'Diffusers', 'Piper'],
    deployment: ['Docker', 'Linux', 'macOS', 'Kubernetes'],
    replaces: 'OpenAI API (Chat, Whisper, TTS, DALL·E)',
    website: 'https://localai.io',
    githubRepo: 'https://github.com/mudler/LocalAI',
    docsUrl: 'https://localai.io/basics/getting_started/',
    huggingfaceUrl: 'https://huggingface.co/models',
    huggingfaceIntegration:
      'Includes an integrated model gallery and direct `huggingface://` model URI support so one server can pull and serve Hugging Face LLMs, embeddings, and diffusion weights.',
    supportedFormats: ['GGUF', 'Safetensors', 'Diffusers', 'Whisper GGML', 'OpenAI REST API'],
    hardwareRequirements: {
      cpu: 'x86_64 or ARM64 CPU (runs without GPU using CPU backends)',
      ram: '8 GB–32 GB+ depending on loaded models',
      vram: 'Optional (CUDA/ROCm/Metal images available)',
      gpuSupport: 'CPU, NVIDIA CUDA, AMD ROCm, Intel SYCL, Apple Metal',
      difficulty: 'Intermediate',
    },
    installCommand: 'curl https://localai.io/install.sh | sh',
    dockerCommand: 'docker run -ti --name local-ai -p 8080:8080 localai/localai:latest-aio-cpu',
    codeExample: `# Run a Hugging Face model gallery entry via LocalAI CLI
local-ai run huggingface://TheBloke/phi-2-GGUF/phi-2.Q4_K_M.gguf

# Query OpenAI-compatible image or chat endpoints on port 8080
curl http://localhost:8080/v1/models`,
    shortDescription:
      'All-in-one OpenAI-compatible local AI server combining text, embeddings, audio transcription, TTS, and image generation.',
    fullDescription:
      'LocalAI takes a modular gRPC backend architecture so a single OpenAI-compatible endpoint can serve text generation, vector embeddings, speech-to-text, text-to-speech, reranking, and image diffusion—even on CPU-only hardware.\n\nInstead of deploying four separate servers for LLMs, Whisper, TTS, and Stable Diffusion, teams drop LocalAI in with Docker and point existing OpenAI SDKs at `localhost:8080/v1`.',
    architectureHighlights:
      'Go API gateway dispatching requests over gRPC to pluggable worker backends (`llama.cpp`, `whisper.cpp`, `transformers`, `diffusers`, `piper`, `vllm`).',
    features: [
      'Unified OpenAI API coverage: Chat, Embeddings, Audio Transcription, TTS, and Images',
      'Direct `huggingface://` URI installation and curated model gallery',
      'CPU-first Docker images alongside GPU CUDA/ROCm builds',
      'Optional peer-to-peer distributed model sharding across nodes',
      'Built-in web UI for model downloads and playground testing',
    ],
    useCases: [
      'Drop-in private AI backend for apps expecting OpenAI chat + speech + image APIs',
      'Air-gapped enterprise environments needing multi-modal endpoints in one container',
      'Running lightweight AI workflows on home servers without dedicated GPUs',
    ],
    pros: [
      'Covers text, audio, embeddings, and images behind one OpenAI-spec API',
      'Works cleanly on CPU-only servers as well as multi-GPU rigs',
      'MIT licensed with active gallery templates',
    ],
    limitations: [
      'Single-modality specialists (like vLLM for LLMs or ComfyUI for images) offer deeper tuning',
      'YAML gallery configs can take trial and error for niche custom models',
    ],
    faqs: [
      {
        q: 'Can LocalAI run completely without a GPU?',
        a: 'Yes. Its `aio-cpu` Docker image runs quantized LLMs, embeddings, Whisper, and TTS purely on CPU.',
      },
      {
        q: 'How do I use Hugging Face models with LocalAI?',
        a: 'You can launch models directly via `local-ai run huggingface://org/repo/file.gguf` or reference Hugging Face repositories inside YAML model configs.',
      },
    ],
  },
  {
    id: 'text-generation-inference',
    slug: 'text-generation-inference',
    name: 'Hugging Face TGI',
    tagline: 'Production-tested LLM inference toolkit built by Hugging Face for high-scale text and vision serving.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'Hugging Face',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Rust / Python',
    techStack: ['Rust', 'Python', 'PyTorch', 'FlashAttention', 'PagedAttention', 'OpenTelemetry'],
    deployment: ['Docker', 'Kubernetes', 'Hugging Face Inference Endpoints'],
    replaces: 'Commercial Hosted LLM APIs',
    website: 'https://huggingface.co/docs/text-generation-inference',
    githubRepo: 'https://github.com/huggingface/text-generation-inference',
    docsUrl: 'https://huggingface.co/docs/text-generation-inference/index',
    huggingfaceUrl: 'https://huggingface.co/docs/text-generation-inference',
    huggingfaceIntegration:
      'Built by Hugging Face to power HuggingChat and Hugging Face Inference Endpoints natively with seamless Hub token auth, Safetensors streaming, and Messages API compatibility.',
    supportedFormats: ['Safetensors', 'GPTQ', 'AWQ', 'EETQ', 'BitsAndBytes', 'FP8', 'Marlin'],
    hardwareRequirements: {
      cpu: 'Linux x86_64',
      ram: '16–64 GB RAM',
      vram: '16 GB–80 GB+ GPU per instance (tensor parallel supported)',
      gpuSupport: 'NVIDIA CUDA, AMD ROCm, Intel Gaudi, AWS Inferentia',
      difficulty: 'Intermediate',
    },
    installCommand: 'docker pull ghcr.io/huggingface/text-generation-inference:latest',
    dockerCommand: 'docker run --gpus all --shm-size 1g -p 8080:80 -v $PWD/data:/data ghcr.io/huggingface/text-generation-inference:latest --model-id meta-llama/Llama-3.1-8B-Instruct',
    codeExample: `# Query Hugging Face TGI Messages API (OpenAI-compatible)
curl http://localhost:8080/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -d '{"model":"tgi","messages":[{"role":"user","content":"Hello from TGI!"}],"max_tokens":128}'`,
    shortDescription:
      'Rust + Python serving server from Hugging Face featuring continuous batching, tensor parallelism, and built-in Prometheus/OTel metrics.',
    fullDescription:
      'Text Generation Inference (TGI) is Hugging Face’s battle-tested serving toolkit built to power production workloads across Hugging Face Inference Endpoints and HuggingChat. Its Rust HTTP/gRPC router coordinates Python/CUDA model shards with minimal CPU overhead.\n\nTGI supports continuous batching, tensor parallelism across multiple GPUs, token streaming via SSE, watermark/grammar constraints, and enterprise observability via OpenTelemetry and Prometheus right out of the container.',
    architectureHighlights:
      'Rust token-streaming router + PyTorch/CUDA sharded inference workers using FlashAttention, PagedAttention, and zero-copy Safetensors weight loading.',
    features: [
      'Built and maintained directly by Hugging Face for Hub models',
      'OpenAI Messages API (`/v1/chat/completions`) plus native `/generate_stream`',
      'Tensor parallelism across multi-GPU servers and diverse accelerators (CUDA, ROCm, Gaudi)',
      'Production-ready Prometheus metrics, OpenTelemetry tracing, and safetensors-only security',
      'Quantization support for GPTQ, AWQ, bitsandbytes, FP8, and Marlin kernels',
    ],
    useCases: [
      'Deploying gated or private Hugging Face Hub models behind production Kubernetes services',
      'Enterprise LLM API hosting requiring OpenTelemetry metrics and strict Safetensors loading',
      'Serving vision-language and tool-calling open models in cloud GPU clusters',
    ],
    pros: [
      'Rock-solid Docker deployment maintained by the Hugging Face team',
      'Excellent telemetry (Prometheus + OpenTelemetry) out of the box',
      'Native support for private Hugging Face Hub tokens (`HF_TOKEN`)',
    ],
    limitations: [
      'Container-centric deployment; less convenient for casual macOS/Windows desktop usage',
      'Newer experimental architectures sometimes land in Transformers/vLLM slightly earlier',
    ],
    faqs: [
      {
        q: 'How do I deploy a private Hugging Face model with TGI?',
        a: 'Pass `-e HF_TOKEN=hf_...` to the TGI Docker container along with `--model-id your-org/private-model`.',
      },
      {
        q: 'Is TGI OpenAI SDK compatible?',
        a: 'Yes, TGI exposes `/v1/chat/completions` compatible with standard OpenAI Python and TypeScript clients.',
      },
    ],
  },
  {
    id: 'litellm',
    slug: 'litellm',
    name: 'LiteLLM',
    tagline: 'Open-source LLM gateway and unified SDK to call 100+ local and cloud models in OpenAI format.',
    sector: 'Local LLM Inference & Gateways',
    sectorSlug: 'inference-gateways',
    maintainer: 'BerriAI',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'FastAPI', 'Prisma', 'PostgreSQL', 'Redis', 'OpenAI SDK'],
    deployment: ['Python SDK', 'Docker', 'CLI Proxy'],
    replaces: 'Proprietary AI Gateways & Vendor Lock-In Wrappers',
    website: 'https://www.litellm.ai',
    githubRepo: 'https://github.com/BerriAI/litellm',
    docsUrl: 'https://docs.litellm.ai',
    huggingfaceUrl: 'https://docs.litellm.ai/docs/providers/huggingface',
    huggingfaceIntegration:
      'Provides built-in `huggingface/` and `huggingface_tgi/` provider adapters so applications can route requests seamlessly between Hugging Face Inference Providers, TGI, Ollama, vLLM, and cloud APIs.',
    supportedFormats: ['OpenAI REST API', 'Anthropic Messages', 'Hugging Face Inference', 'Ollama', 'vLLM', 'Bedrock', 'Vertex AI'],
    hardwareRequirements: {
      cpu: 'Any x86_64 or ARM64 CPU (lightweight proxy)',
      ram: '512 MB–2 GB+ RAM (depends on concurrency)',
      vram: 'None (routes to local or remote model servers)',
      gpuSupport: 'N/A (API Gateway / SDK)',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install "litellm[proxy]"',
    dockerCommand: 'docker run -p 4000:4000 ghcr.io/berriai/litellm:main-latest --port 4000',
    codeExample: `from litellm import completion

# Call a Hugging Face or local Ollama model with identical OpenAI syntax
response = completion(
    model="huggingface/meta-llama/Llama-3.1-8B-Instruct",
    messages=[{"role": "user", "content": "Compare MIT and Apache 2.0"}]
)
print(response.choices[0].message.content)`,
    shortDescription:
      'Unified Python SDK and proxy gateway connecting Hugging Face, Ollama, vLLM, OpenAI, and Anthropic behind one interface.',
    fullDescription:
      'LiteLLM solves provider fragmentation in production AI applications. Using either its lightweight Python SDK or standalone FastAPI proxy server, engineering teams call over 100 LLM providers—including Hugging Face Inference Endpoints, TGI, vLLM, Ollama, Bedrock, and OpenAI—using a single standardized schema.\n\nBeyond format translation, the LiteLLM Proxy adds load balancing, automatic cross-provider fallbacks, per-key budgets, rate limiting, and audit logging into Langfuse or Prometheus.',
    architectureHighlights:
      'Stateless provider translation layer in Python paired with an optional FastAPI + PostgreSQL/Redis proxy for virtual keys, spend tracking, and router fallbacks.',
    features: [
      'One OpenAI-compatible interface across Hugging Face, Ollama, vLLM, OpenAI, and Claude',
      'Automatic retries, cooldowns, and fallback routing if a primary model server goes down',
      'Virtual API keys with per-user or per-team token budgets and rate limits',
      'Native logging callbacks to Langfuse, OpenTelemetry, and Prometheus',
      'Streaming, tool calling, vision, and embeddings normalization',
    ],
    useCases: [
      'Routing cheap/private queries to local vLLM/Ollama while falling back to cloud models for edge cases',
      'Issuing budget-capped virtual API keys to internal developers across a company',
      'A/B testing Hugging Face open-weights models against closed models without code changes',
    ],
    pros: [
      'Eliminates provider lock-in across 100+ local and hosted backends',
      'MIT core license with very fast adoption across Python agent frameworks',
      'Makes hybrid local + cloud failover trivial to configure',
    ],
    limitations: [
      'Proxy admin UI and enterprise RBAC features sit in commercial tiers',
      'Adds a small proxy hop if not using direct SDK translation',
    ],
    faqs: [
      {
        q: 'Can LiteLLM route between Ollama, vLLM, and Hugging Face?',
        a: 'Yes. Configure multiple `model_list` backends in `config.yaml`, and LiteLLM load-balances or fails over automatically.',
      },
      {
        q: 'Is LiteLLM free for commercial use?',
        a: 'The core SDK and proxy are MIT licensed and free to self-host commercially.',
      },
    ],
  },
];
