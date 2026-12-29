export const MULTIMODAL_VOICE_VISION_TOOLS = [
  {
    id: 'comfyui',
    slug: 'comfyui',
    name: 'ComfyUI',
    tagline: 'Modular node-based GUI and API backend for Flux, Stable Diffusion, ControlNet, and open-weights video generation.',
    sector: 'Image, Video & Voice AI',
    sectorSlug: 'multimodal-voice-vision',
    maintainer: 'Comfy Org',
    releaseYear: 2023,
    license: 'GPL-3.0',
    licenseType: 'Copyleft',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'PyTorch', 'Node Graph Engine', 'Flux', 'SDXL', 'Wan2.1', 'Safetensors'],
    deployment: ['Desktop App', 'Python Portable', 'Docker'],
    replaces: 'Midjourney, Closed Node Image/Video Studios',
    website: 'https://www.comfy.org',
    githubRepo: 'https://github.com/Comfy-Org/ComfyUI',
    docsUrl: 'https://docs.comfy.org',
    huggingfaceUrl: 'https://huggingface.co/Comfy-Org',
    huggingfaceIntegration:
      'Maintains an official Hugging Face organization (`huggingface.co/Comfy-Org`) hosting ready-to-drop FP8/BF16 repackaged Flux, SDXL, and Wan video checkpoints; every ComfyUI workflow embeds reproducible JSON node metadata inside generated PNGs.',
    supportedFormats: ['Safetensors', 'GGUF (via nodes)', 'FP8', 'LoRA', 'ControlNet', 'Workflow PNG/JSON'],
    hardwareRequirements: {
      cpu: 'Modern Windows, Linux, or Apple Silicon machine',
      ram: '16–32 GB+ RAM (essential for large Flux/Wan text encoders)',
      vram: '6 GB–24 GB+ NVIDIA GPU (or Apple Silicon Metal / CPU fallback)',
      gpuSupport: 'NVIDIA CUDA, Apple MPS, AMD ROCm, Intel Arc',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install comfy-cli && comfy install',
    dockerCommand: 'docker run --gpus all -p 8188:8188 yanwk/comfyui-boot:latest',
    codeExample: `# Install ComfyUI quickly via official CLI
pip install comfy-cli
comfy install
comfy launch -- --listen 0.0.0.0 --port 8188`,
    shortDescription:
      'The industry-standard visual node graph for local image and video diffusion — supporting Flux, SDXL, LoRAs, upscalers, and Wan2.1.',
    fullDescription:
      'ComfyUI revolutionized local generative media by exposing the entire diffusion pipeline as an explicit directed acyclic graph (DAG) of nodes. Rather than hiding sampling behind static sliders, artists and engineers connect checkpoints, CLIP/T5 text encoders, LoRAs, ControlNets, regional masks, latent upscalers, and video samplers visually.\n\nBecause ComfyUI aggressively frees intermediate VRAM and executes only modified nodes when tweaking prompts or seeds, it runs massive models like Flux and Wan2.1 video efficiently even on consumer GPUs—and exports any graph directly as an API JSON payload.',
    architectureHighlights:
      'Lazy graph-caching execution engine in Python/PyTorch with smart VRAM offloading, custom node ecosystem (`ComfyUI-Manager`), and embedded PNG workflow serialization.',
    features: [
      'Smart graph caching skips unchanged nodes (e.g., text encoding) for instant re-renders',
      'Supports Flux, SDXL, SD3.5, Wan2.1 video, LTX-Video, ControlNet, and IP-Adapter',
      'Every output PNG embeds the full reproducible node graph — drag any image in to reload',
      'Headless API mode (`/prompt`) powers automated production rendering backends',
      'Official `Comfy-Org` Hugging Face model repositories with clean FP8/BF16 packaging',
    ],
    useCases: [
      'Building repeatable product photography, inpainting, and upscaling studio pipelines',
      'Running local video generation (Wan2.1) and image generation (Flux) with zero cloud fees',
      'Exposing repeatable visual artist graphs as backend REST rendering APIs',
    ],
    pros: [
      'Unmatched control, memory efficiency, and day-one support for new Hugging Face media models',
      'Drag-and-drop workflow sharing inside generated PNG files',
    ],
    limitations: [
      'Steeper initial learning curve than simplified GUIs; GPL-3.0 copyleft terms apply',
    ],
    faqs: [
      {
        q: 'How do Hugging Face models work in ComfyUI?',
        a: 'Download `.safetensors` checkpoints, LoRAs, or VAE files from Hugging Face (including `Comfy-Org` repos) into `ComfyUI/models/` folders, or use built-in Hugging Face loader nodes.',
      },
    ],
  },
  {
    id: 'wan2-1',
    slug: 'wan2-1',
    name: 'Wan2.1',
    tagline: 'Apache-2.0 open-weights video generation suite supporting Text-to-Video, Image-to-Video, and local 8 GB VRAM runs.',
    sector: 'Image, Video & Voice AI',
    sectorSlug: 'multimodal-voice-vision',
    maintainer: 'Alibaba Tongyi Wanxiang (Wan-Video)',
    releaseYear: 2025,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', '3D Causal VAE', 'Diffusion Transformer (DiT)', 'Diffusers', 'ComfyUI'],
    deployment: ['Python', 'Hugging Face Diffusers', 'ComfyUI'],
    replaces: 'Closed Commercial AI Video Subscriptions (Runway, Kling, Sora)',
    website: 'https://github.com/Wan-Video/Wan2.1',
    githubRepo: 'https://github.com/Wan-Video/Wan2.1',
    docsUrl: 'https://huggingface.co/docs/diffusers/main/en/api/pipelines/wan',
    huggingfaceUrl: 'https://huggingface.co/Wan-Video',
    huggingfaceIntegration:
      'All official 1.3B and 14B T2V/I2V checkpoints are hosted directly on Hugging Face (`huggingface.co/Wan-Video`) with native `WanPipeline` support inside Hugging Face Diffusers and ComfyUI.',
    supportedFormats: ['Safetensors', 'Diffusers `WanPipeline`', 'ComfyUI checkpoints', '480p / 720p MP4'],
    hardwareRequirements: {
      cpu: 'Modern Linux / Windows workstation',
      ram: '16–32 GB+ RAM',
      vram: '~8.19 GB VRAM for 1.3B model; 24 GB+ (or FP8/offload) for 14B model',
      gpuSupport: 'NVIDIA CUDA (RTX 4090 / 3090 / A100 / H100)',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install diffusers transformers accelerate',
    dockerCommand: 'docker run --gpus all -it python:3.11-slim bash -c "pip install diffusers transformers accelerate && python3"',
    codeExample: `import torch
from diffusers import WanPipeline
from diffusers.utils import export_to_video

pipe = WanPipeline.from_pretrained("Wan-Video/Wan2.1-T2V-1.3B-Diffusers", torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()
frames = pipe("A misty mountain lake at sunrise, cinematic drone shot", num_frames=49).frames[0]
export_to_video(frames, "wan_demo.mp4", fps=16)`,
    shortDescription:
      'Leading Apache-2.0 open video foundation model bringing realistic motion, visual text rendering, and local 8 GB VRAM generation.',
    fullDescription:
      'Wan2.1 closed much of the gap between proprietary cloud video generators and open-weights local AI. Using a custom spatiotemporal 3D Causal VAE (`Wan-VAE`) and Diffusion Transformer architecture, Wan2.1 preserves temporal coherence across frames while supporting both Text-to-Video and Image-to-Video.\n\nCrucially, the team released both a high-fidelity 14B model and a compact 1.3B variant capable of generating 480p clips in roughly ~8.2 GB of consumer GPU VRAM—fully integrated into Hugging Face Diffusers and ComfyUI under an Apache-2.0 license.',
    architectureHighlights:
      '3D Causal Spatiotemporal VAE paired with Flow-Matching Diffusion Transformer (DiT) in 1.3B and 14B parameter scales hosted natively on Hugging Face.',
    features: [
      'Permissive Apache-2.0 open weights for commercial & creative pipelines',
      'Compact 1.3B model runs locally on ~8.2 GB consumer GPUs (480p generation)',
      'High-detail 14B T2V and I2V checkpoints support 480p and 720p generation',
      'Native `WanPipeline` inside Hugging Face Diffusers and ComfyUI workflows',
      'Strong motion physics and bilingual English/Chinese on-screen text generation',
    ],
    useCases: [
      'Generating short B-roll, product animations, and visual concepts locally without SaaS credits',
      'Animating static AI or studio photographs into smooth video clips (Image-to-Video)',
    ],
    pros: [
      'True Apache-2.0 license (unlike non-commercial research-only video releases)',
      '1.3B weight size makes local consumer GPU experimentation practical',
    ],
    limitations: [
      '14B model at 720p remains slow on single consumer GPUs without multi-GPU or FP8 optimizations',
    ],
    faqs: [
      {
        q: 'Can I run Wan2.1 directly with Hugging Face Diffusers?',
        a: 'Yes! `WanPipeline` and `WanImageToVideoPipeline` are built straight into Hugging Face `diffusers` loading weights from `Wan-Video/*` on the Hub.',
      },
    ],
  },
  {
    id: 'whisper-cpp',
    slug: 'whisper-cpp',
    name: 'whisper.cpp',
    tagline: 'Zero-dependency C/C++ port of OpenAI Whisper for ultra-fast offline speech recognition on CPU, Apple Silicon, and GPU.',
    sector: 'Image, Video & Voice AI',
    sectorSlug: 'multimodal-voice-vision',
    maintainer: 'ggml-org (Georgi Gerganov & contributors)',
    releaseYear: 2022,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'C / C++',
    techStack: ['C++', 'GGML', 'Apple Metal / CoreML', 'CUDA', 'Vulkan', 'OpenVINO'],
    deployment: ['CLI', 'C/C++ Library', 'macOS / Windows / Linux / iOS / Android'],
    replaces: 'Whisper Cloud API, Deepgram, Paid Transcription SaaS',
    website: 'https://github.com/ggml-org/whisper.cpp',
    githubRepo: 'https://github.com/ggml-org/whisper.cpp',
    docsUrl: 'https://github.com/ggml-org/whisper.cpp#readme',
    huggingfaceUrl: 'https://huggingface.co/ggerganov/whisper.cpp',
    huggingfaceIntegration:
      'Official quantized and full GGML Whisper checkpoints (`tiny` through `large-v3-turbo`) are hosted directly at `huggingface.co/ggerganov/whisper.cpp`.',
    supportedFormats: ['GGML binary weights (Q4/Q5/Q8/F16)', 'WAV / 16kHz PCM', 'SRT / VTT / JSON / TXT'],
    hardwareRequirements: {
      cpu: 'Any x86_64, ARM NEON, or Apple Silicon CPU',
      ram: '300 MB–4 GB RAM depending on model (`tiny` to `large-v3-turbo`)',
      vram: 'Optional (runs blazingly fast on Apple Neural Engine/Metal or CUDA)',
      gpuSupport: 'Apple Metal/CoreML, NVIDIA CUDA, Vulkan, OpenVINO, CPU',
      difficulty: 'Beginner',
    },
    installCommand: 'brew install whisper-cpp',
    dockerCommand: 'docker run --rm -it ghcr.io/ggml-org/whisper.cpp:main',
    codeExample: `# Download quantized large-v3-turbo directly from Hugging Face & transcribe
./models/download-ggml-model.sh large-v3-turbo
./build/bin/whisper-cli -m models/ggml-large-v3-turbo.bin -f samples/jfk.wav --output-srt`,
    shortDescription:
      'Lightweight MIT-licensed C/C++ speech-to-text engine transcribing audio locally on laptops, phones, and servers with zero Python overhead.',
    fullDescription:
      'Running PyTorch Whisper in production or desktop apps drags in gigabytes of Python dependencies. `whisper.cpp` reimplements the entire Whisper encoder-decoder architecture in pure, dependency-free C/C++ using the `ggml` tensor library.\n\nWith integer quantization (`Q5_0`, `Q8_0`) and Apple CoreML/Metal or CUDA acceleration, `whisper.cpp` transcribes hours of speech in minutes locally, outputs timestamps (`SRT`, `VTT`, `JSON`), and powers real-time voice apps across macOS, Windows, Linux, iOS, and WebAssembly.',
    architectureHighlights:
      'Zero-dependency C/C++ GGML inference engine featuring quantized Whisper weights, CoreML/Metal/CUDA/OpenVINO backends, and built-in VAD/streaming examples.',
    features: [
      'Zero Python or PyTorch runtime dependencies — compiles to one tiny native binary',
      'Official quantized Whisper GGML checkpoints hosted on Hugging Face (`ggerganov/whisper.cpp`)',
      'Supports `whisper-large-v3-turbo` for near-large accuracy at dramatically higher speed',
      'Outputs plain text, `.srt`, `.vtt`, word-level timestamps, and JSON',
      'Runs everywhere: servers, Apple Silicon, Raspberry Pi, iOS, Android, and browsers (WASM)',
    ],
    useCases: [
      'Offline medical, legal, or meeting transcription where audio cannot leave local hardware',
      'Generating accurate SRT/VTT video subtitles in local media pipelines',
      'Building real-time voice-command frontends paired with Kokoro TTS and Ollama',
    ],
    pros: [
      'Tiny memory footprint (~400 MB–2 GB) and blazing speed on Apple Silicon and CPUs',
      'MIT licensed and easy to embed inside C++, Rust, Go, or desktop apps',
    ],
    limitations: [
      'Accepts 16 kHz mono WAV natively (pair with `ffmpeg` to convert MP3/MP4 inputs)',
    ],
    faqs: [
      {
        q: 'Which Whisper model inside whisper.cpp gives the best speed-to-accuracy balance?',
        a: '`ggml-large-v3-turbo` (or `Q5_0`/`Q8_0` variants on Hugging Face) gives high multilingual transcription accuracy at several times the speed of `large-v3`.',
      },
    ],
  },
  {
    id: 'kokoro-fastapi',
    slug: 'kokoro-fastapi',
    name: 'Kokoro-FastAPI',
    tagline: 'OpenAI-compatible FastAPI wrapper for Kokoro-82M — fast, natural Apache-2.0 neural text-to-speech.',
    sector: 'Image, Video & Voice AI',
    sectorSlug: 'multimodal-voice-vision',
    maintainer: 'remsky (wrapping hexgrad/Kokoro-82M)',
    releaseYear: 2025,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'FastAPI', 'Kokoro-82M', 'ONNX / PyTorch', 'Docker', 'OpenAI Speech API'],
    deployment: ['Docker (CPU & GPU)', 'Python'],
    replaces: 'ElevenLabs API, OpenAI TTS API ($15/1M chars)',
    website: 'https://github.com/remsky/Kokoro-FastAPI',
    githubRepo: 'https://github.com/remsky/Kokoro-FastAPI',
    docsUrl: 'https://github.com/remsky/Kokoro-FastAPI#readme',
    huggingfaceUrl: 'https://huggingface.co/hexgrad/Kokoro-82M',
    huggingfaceIntegration:
      'Pulls the Apache-2.0 `hexgrad/Kokoro-82M` model weights and voice packs directly from Hugging Face Hub and serves them behind `/v1/audio/speech`.',
    supportedFormats: ['OpenAI `/v1/audio/speech`', 'MP3 / WAV / Opus / FLAC / PCM streaming', 'Multi-voice blending'],
    hardwareRequirements: {
      cpu: 'Modern x86_64 or ARM64 CPU (ONNX CPU image works smoothly)',
      ram: '2–4 GB RAM',
      vram: 'Optional (~1–2 GB VRAM on GPU yields real-time streaming at massive throughput)',
      gpuSupport: 'NVIDIA CUDA or CPU (ONNX)',
      difficulty: 'Beginner',
    },
    installCommand: 'docker pull ghcr.io/remsky/kokoro-fastapi-cpu:latest',
    dockerCommand: 'docker run -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-cpu:latest',
    codeExample: `# Drop-in replacement for OpenAI TTS on localhost:8880
curl http://localhost:8880/v1/audio/speech \\
  -H "Content-Type: application/json" \\
  -d '{"model":"kokoro","input":"Welcome to open-source voice AI.","voice":"af_heart"}' \\
  --output speech.mp3`,
    shortDescription:
      '82M-parameter Apache-2.0 neural TTS server delivering natural human speech via a drop-in OpenAI `/v1/audio/speech` API.',
    fullDescription:
      'High-quality neural text-to-speech used to require multi-billion-parameter GPU models or expensive cloud subscriptions. Kokoro-82M (`hexgrad/Kokoro-82M` on Hugging Face) proved that a carefully trained 82-million-parameter model can match much larger proprietary voices while running effortlessly even on CPU.\n\n`Kokoro-FastAPI` packages Kokoro-82M into a production Dockerized FastAPI server with an interactive web UI, voice blending, chunked streaming, and a 100% OpenAI-compatible `/v1/audio/speech` endpoint—plugging straight into Open WebUI and voice agents.',
    architectureHighlights:
      'FastAPI async audio streaming service wrapping the compact StyleTTS2-derived `Kokoro-82M` architecture (PyTorch GPU or ONNX CPU) fetched from Hugging Face.',
    features: [
      'Tiny 82M-parameter Apache-2.0 model runs smoothly on CPU or modest GPUs',
      'Drop-in OpenAI `/v1/audio/speech` compatibility (works with Open WebUI & OpenAI SDKs)',
      'Supports weighted voice blending (combining multiple voice packs seamlessly)',
      'Streams MP3, WAV, Opus, and PCM with interactive web tester UI',
    ],
    useCases: [
      'Adding natural zero-cost voice responses to local Open WebUI and voice agents',
      'Batch-generating audiobooks, tutorials, and video voiceovers privately',
    ],
    pros: [
      'True Apache-2.0 license with remarkably natural prosody for an 82M model',
      'Minute-one Docker deployment on either CPU or GPU',
    ],
    limitations: [
      'Not a zero-shot arbitrary voice cloning model (uses curated preset & blended voices)',
    ],
    faqs: [
      {
        q: 'Can I use Kokoro-FastAPI commercially?',
        a: 'Yes! Both Kokoro-82M on Hugging Face and Kokoro-FastAPI are Apache-2.0 licensed.',
      },
    ],
  },
];
