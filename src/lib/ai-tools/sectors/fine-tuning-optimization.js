export const FINE_TUNING_OPTIMIZATION_TOOLS = [
  {
    id: 'peft',
    slug: 'peft',
    name: 'Hugging Face PEFT',
    tagline: 'Parameter-Efficient Fine-Tuning library supporting LoRA, QLoRA, DoRA, IA3, and prompt tuning.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'Hugging Face',
    releaseYear: 2022,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', 'LoRA', 'QLoRA', 'DoRA', 'Transformers', 'Diffusers'],
    deployment: ['Python Library'],
    replaces: 'Expensive Full-Parameter Cluster Fine-Tuning',
    website: 'https://huggingface.co/docs/peft',
    githubRepo: 'https://github.com/huggingface/peft',
    docsUrl: 'https://huggingface.co/docs/peft/index',
    huggingfaceUrl: 'https://huggingface.co/docs/peft',
    huggingfaceIntegration:
      'Maintained by Hugging Face so tiny multi-megabyte `adapter_model.safetensors` adapters attach seamlessly to `transformers` and `diffusers` models and serve in vLLM/TGI.',
    supportedFormats: ['adapter_model.safetensors', 'LoRA', 'DoRA', 'IA3', 'LoHa/LoKr'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '16 GB+ RAM',
      vram: '8 GB–24 GB+ GPU (works with 4-bit QLoRA on single consumer GPUs)',
      gpuSupport: 'NVIDIA CUDA, Apple MPS, AMD ROCm, Intel XPU',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install peft',
    dockerCommand: 'docker run --gpus all -it python:3.11-slim bash -c "pip install peft transformers && python3"',
    codeExample: `from peft import LoraConfig, get_peft_model

config = LoraConfig(r=16, lora_alpha=32, target_modules=["q_proj", "v_proj"], task_type="CAUSAL_LM")
peft_model = get_peft_model(base_model, config)
peft_model.print_trainable_parameters()`,
    shortDescription:
      'Official Hugging Face library to adapt multi-billion-parameter models by training <1% of weights via LoRA and QLoRA.',
    fullDescription:
      'Full fine-tuning of an 8B or 70B model demands massive GPU clusters and produces giant duplicate checkpoints for every task. Hugging Face PEFT freezes the pretrained base model and injects tiny trainable low-rank matrices (LoRA, DoRA, AdaLoRA, IA3) into selected projection layers.\n\nThe resulting adapter checkpoint is often only 20 MB–150 MB, easily versioned on Hugging Face Hub, dynamically hot-swapped in multi-LoRA servers like vLLM, or merged back into base weights for zero-latency inference.',
    architectureHighlights:
      'Dynamic `PeftModel` layer injection over PyTorch modules, training <1–2% of parameters while freezing base weights (often in 4-bit NF4 via bitsandbytes).',
    features: [
      'Implements LoRA, QLoRA, DoRA, AdaLoRA, Prefix Tuning, IA3, and LoHa/LoKr',
      'Produces tiny portable adapters (`adapter_model.safetensors`) shareable on Hugging Face',
      'Supports hot-swapping multiple task adapters over one frozen base model',
      'One-call `merge_and_unload()` bakes adapter weights back into the base checkpoint',
    ],
    useCases: [
      'Adapting Llama, Qwen, or Mistral models to company tone, schemas, or domain jargon',
      'Training lightweight style/subject LoRAs for Diffusers image pipelines',
      'Multi-tenant SaaS serving 50 customer adapters from a single GPU base model',
    ],
    pros: [
      'Cuts fine-tuning VRAM and storage requirements by an order of magnitude',
      'Standard format across Transformers, TRL, Unsloth, Axolotl, and vLLM',
    ],
    limitations: [
      'Deep knowledge injection or entirely new languages may still require continual pretraining',
    ],
    faqs: [
      {
        q: 'Do LoRA adapters add latency in production?',
        a: 'No if you call `merge_and_unload()` to merge weights into the base model before exporting.',
      },
    ],
  },
  {
    id: 'trl',
    slug: 'trl',
    name: 'Hugging Face TRL',
    tagline: 'Full-stack post-training library for Supervised Fine-Tuning (SFT), DPO, GRPO, PPO, and reward modeling.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'Hugging Face',
    releaseYear: 2020,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', 'Transformers', 'PEFT', 'Accelerate', 'vLLM rollout'],
    deployment: ['Python Library', 'CLI (`trl`)'],
    replaces: 'Closed RLHF / Model Alignment APIs',
    website: 'https://huggingface.co/docs/trl',
    githubRepo: 'https://github.com/huggingface/trl',
    docsUrl: 'https://huggingface.co/docs/trl/index',
    huggingfaceUrl: 'https://huggingface.co/docs/trl',
    huggingfaceIntegration:
      'Built directly on Transformers, Datasets, Accelerate, and PEFT with turnkey `SFTTrainer`, `DPOTrainer`, and `GRPOTrainer` pipelines that push directly to Hugging Face Hub.',
    supportedFormats: ['Hugging Face Datasets', 'Conversational chat datasets', 'Preference pairs', 'Safetensors/PEFT'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '16–64 GB RAM',
      vram: '12 GB–80 GB+ NVIDIA/AMD GPU (paired with QLoRA/Unsloth/vLLM)',
      gpuSupport: 'NVIDIA CUDA, AMD ROCm',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install trl',
    dockerCommand: 'docker run --gpus all -it python:3.11-slim bash -c "pip install trl peft transformers && python3"',
    codeExample: `from trl import SFTTrainer, SFTConfig

trainer = SFTTrainer(
    model="Qwen/Qwen2.5-1.5B-Instruct",
    train_dataset=dataset,
    args=SFTConfig(output_dir="./out", per_device_train_batch_size=2, bf16=True),
)
trainer.train()`,
    shortDescription:
      'Official Hugging Face post-training toolkit for instruction tuning (SFT) and preference/reasoning alignment (DPO, GRPO, PPO).',
    fullDescription:
      'Modern open-weights models owe much of their usefulness to post-training alignment—teaching base models to follow chat formats, prefer helpful answers, and reason step by step. Hugging Face TRL (Transformer Reinforcement Learning) standardizes every post-training stage inside clean Trainer classes.\n\nFrom supervised fine-tuning (`SFTTrainer`) to direct preference optimization (`DPOTrainer`, `ORPOTrainer`) and verifiable-reward reasoning training (`GRPOTrainer` with vLLM rollout acceleration), TRL lets teams replicate frontier alignment recipes in pure Python.',
    architectureHighlights:
      'Modular Hugging Face Trainer extensions integrating PEFT QLoRA, Accelerate FSDP/DeepSpeed, packing, and optional vLLM fast generation rollouts for RL.',
    features: [
      '`SFTTrainer` with automatic chat-template formatting and sequence packing',
      'Preference alignment via `DPOTrainer`, `ORPOTrainer`, `KTOTrainer`, and `RewardTrainer`',
      '`GRPOTrainer` for verifiable reasoning tasks (math, code, rule-based rewards)',
      'Seamless vLLM acceleration during online reinforcement learning rollouts',
    ],
    useCases: [
      'Fine-tuning open LLMs on custom instruction and tool-calling datasets',
      'Reducing hallucinations or enforcing style preferences using DPO preference pairs',
      'Training reasoning behavior with GRPO verifiable reward functions',
    ],
    pros: [
      'Cleanest official Hugging Face alignment recipes in active development',
      'Pairs natively with Unsloth, PEFT, and DeepSpeed',
    ],
    limitations: [
      'Online RL methods (PPO/GRPO) still demand careful reward shaping and VRAM sizing',
    ],
    faqs: [
      {
        q: 'Can I use TRL with Unsloth?',
        a: 'Yes! Unsloth accelerates TRL’s `SFTTrainer`, `DPOTrainer`, and `GRPOTrainer` directly as drop-in replacements.',
      },
    ],
  },
  {
    id: 'unsloth',
    slug: 'unsloth',
    name: 'Unsloth',
    tagline: '2x faster, up to 70% lower-VRAM LLM & vision fine-tuning with custom Triton kernels.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'Unsloth AI',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / Triton',
    techStack: ['Python', 'Triton', 'PyTorch', 'Transformers', 'PEFT', 'TRL', 'GGUF'],
    deployment: ['Python Library', 'Google Colab', 'Local Linux/WSL2', 'Docker'],
    replaces: 'Slow Unoptimized Fine-Tuning Pipelines',
    website: 'https://unsloth.ai',
    githubRepo: 'https://github.com/unslothai/unsloth',
    docsUrl: 'https://docs.unsloth.ai',
    huggingfaceUrl: 'https://huggingface.co/unsloth',
    huggingfaceIntegration:
      'Maintains a widely used Hugging Face organization (`huggingface.co/unsloth`) publishing pre-quantized 4-bit and dynamic GGUF checkpoints, and exports trained LoRAs directly to Hugging Face Hub or GGUF.',
    supportedFormats: ['Safetensors', '4-bit BNB', 'Dynamic GGUF', 'Ollama Modelfile', 'vLLM export'],
    hardwareRequirements: {
      cpu: 'Linux or Windows WSL2 x86_64',
      ram: '16 GB+ RAM',
      vram: '8 GB–80 GB NVIDIA/AMD/Intel GPU (runs 8B QLoRA on 8 GB VRAM)',
      gpuSupport: 'NVIDIA CUDA (T4/RTX 30/40/50/A100/H100), AMD ROCm, Intel',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install unsloth',
    dockerCommand: 'docker run --gpus all -it unsloth/unsloth:latest',
    codeExample: `from unsloth import FastLanguageModel

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Qwen2.5-7B-Instruct-bnb-4bit",
    max_seq_length=2048,
    load_in_4bit=True,
)
model = FastLanguageModel.get_peft_model(model, r=16, lora_alpha=16)`,
    shortDescription:
      'Hand-written Triton kernels that make fine-tuning Llama, Qwen, DeepSeek, Gemma, and Vision LLMs dramatically faster with zero accuracy loss.',
    fullDescription:
      'Unsloth rewrote the core backpropagation math and attention/RMSNorm/RoPE/Cross-Entropy kernels of PyTorch transformers manually in OpenAI Triton. By avoiding generic PyTorch tensor copies and applying exact manual autograd, Unsloth cuts fine-tuning VRAM usage by up to 70% while doubling training speed—without any mathematical approximation.\n\nIt wraps cleanly around Hugging Face `TRL` trainers (`SFTTrainer`, `DPOTrainer`, `GRPOTrainer`) and includes built-in one-line export straight to GGUF for Ollama/llama.cpp or merged 16-bit Safetensors for vLLM.',
    architectureHighlights:
      'Custom OpenAI Triton fused kernels (RoPE, SwiGLU, CrossEntropy, RMSNorm) paired with manual autograd and smart memory-efficient gradient checkpointing.',
    features: [
      '2x+ faster SFT, DPO, and GRPO training with up to 70% less GPU memory',
      'Supports Llama 3/4, Qwen 2.5/3, DeepSeek, Gemma, Mistral, and Vision/TTS models',
      'Built-in one-call export to GGUF (Ollama/llama.cpp), vLLM, or Hugging Face Hub',
      'Zero accuracy degradation vs standard PyTorch/Hugging Face training',
    ],
    useCases: [
      'Fine-tuning 7B–14B models on free Colab T4 GPUs or single consumer RTX cards',
      'Training custom GRPO reasoning models on smaller hardware footprints',
      'Exporting custom fine-tunes directly into Ollama GGUFs in one workflow',
    ],
    pros: [
      'Massive speed & memory win on consumer and cloud GPUs alike',
      'Drop-in compatibility with Hugging Face TRL and PEFT configs',
      'Active `unsloth` Hugging Face model hub with dynamic quants',
    ],
    limitations: [
      'Free Apache-2.0 tier targets single-GPU workloads (multi-GPU enterprise tuning has separate offerings)',
      'Best supported on Linux/WSL2 NVIDIA environments',
    ],
    faqs: [
      {
        q: 'Can Unsloth export directly to Ollama or Hugging Face?',
        a: 'Yes! Call `model.save_pretrained_gguf(...)` or `model.push_to_hub_gguf(...)` to quantize and export straight to GGUF/Ollama.',
      },
    ],
  },
  {
    id: 'axolotl',
    slug: 'axolotl',
    name: 'Axolotl',
    tagline: 'YAML-driven post-training and fine-tuning powerhouse supporting LoRA, QLoRA, full fine-tuning, DPO, FSDP, and DeepSpeed.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'Axolotl AI',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', 'Transformers', 'PEFT', 'TRL', 'DeepSpeed', 'FSDP', 'FlashAttention'],
    deployment: ['CLI (`axolotl train`)', 'Docker', 'Multi-GPU Cloud Clusters'],
    replaces: 'Custom Fragile Distributed Fine-Tuning Scripts',
    website: 'https://docs.axolotl.ai',
    githubRepo: 'https://github.com/axolotl-ai-cloud/axolotl',
    docsUrl: 'https://docs.axolotl.ai',
    huggingfaceUrl: 'https://huggingface.co/models',
    huggingfaceIntegration:
      'Downloads any Hugging Face base model and dataset via YAML config (`base_model:`, `datasets:`) and automatically pushes merged or LoRA checkpoints to Hugging Face Hub.',
    supportedFormats: ['Safetensors', 'PEFT LoRA/QLoRA', 'FP8', 'GPTQ', 'Alpaca/ShareGPT/OpenAI JSONL'],
    hardwareRequirements: {
      cpu: 'Linux x86_64',
      ram: '32–128 GB+ RAM',
      vram: '24 GB–80 GB+ NVIDIA GPUs (scales to multi-node H100s)',
      gpuSupport: 'NVIDIA CUDA (Ampere/Hopper/Blackwell), AMD ROCm',
      difficulty: 'Intermediate to Advanced',
    },
    installCommand: 'pip install axolotl',
    dockerCommand: 'docker run --gpus all -it axolotlai/axolotl:main-latest',
    codeExample: `# Train any Hugging Face model from a single reproducible YAML file
axolotl preprocess config.yml
axolotl train config.yml`,
    shortDescription:
      'Reproducible YAML-based LLM fine-tuning suite loved by open-weights researchers for multi-GPU FSDP, DeepSpeed, and sequence packing.',
    fullDescription:
      'Axolotl eliminates the need to write custom training scripts every time a new open model drops. Teams capture base model ID, tokenizer settings, dataset formats, FlashAttention, sample packing, LoRA/QLoRA parameters, and DeepSpeed/FSDP topology inside one declarative YAML file.\n\nBecause every hyperparameter and preprocessing option is version-controlled in YAML, Axolotl has become a go-to framework behind many popular community fine-tunes on the Hugging Face Open LLM ecosystem.',
    architectureHighlights:
      'Declarative YAML orchestration wrapping Hugging Face Transformers, Accelerate, DeepSpeed/FSDP, multipack/sample-packing, and Liger/FlashAttention kernels.',
    features: [
      'Declarative YAML training configs for full reproducibility across teams',
      'Supports Full Fine-Tuning, LoRA, QLoRA, DPO, ORPO, KTO, and Multimodal VLMs',
      'Sample packing and FlashAttention-2/3 maximize GPU utilization on variable-length datasets',
      'Built-in multi-GPU & multi-node DeepSpeed ZeRO and PyTorch FSDP scaling',
    ],
    useCases: [
      'Multi-GPU cluster fine-tuning of 32B–70B+ open-weights models',
      'Reproducible ML pipelines tracked in Git with YAML diffs',
      'Combining multiple Hugging Face datasets (ShareGPT, OpenAI messages, completion) seamlessly',
    ],
    pros: [
      'Industry-favorite for multi-GPU distributed open-weights fine-tuning',
      'Supports dozens of dataset formats and cutting-edge kernels cleanly',
    ],
    limitations: [
      'Dense YAML options have a learning curve for first-time fine-tuners',
    ],
    faqs: [
      {
        q: 'Axolotl vs Unsloth — how do I choose?',
        a: 'Pick Unsloth for fast single-GPU QLoRA/GRPO efficiency; pick Axolotl when you want YAML-driven multi-GPU FSDP/DeepSpeed cluster runs and rich dataset mixing.',
      },
    ],
  },
  {
    id: 'llama-factory',
    slug: 'llama-factory',
    name: 'LLaMA-Factory',
    tagline: 'Unified CLI and zero-code WebUI for fine-tuning and aligning 100+ open-weights LLMs and VLMs.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'hiyouga & community',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', 'Gradio (LLaMA Board)', 'Transformers', 'PEFT', 'TRL', 'Unsloth', 'vLLM'],
    deployment: ['WebUI (`llamafactory-cli webui`)', 'CLI', 'Docker'],
    replaces: 'No-Code Commercial Fine-Tuning Platforms',
    website: 'https://github.com/hiyouga/LLaMA-Factory',
    githubRepo: 'https://github.com/hiyouga/LLaMA-Factory',
    docsUrl: 'https://llamafactory.readthedocs.io',
    huggingfaceUrl: 'https://huggingface.co/models',
    huggingfaceIntegration:
      'Supports direct Hugging Face Hub model selection, template auto-matching across 100+ LLM/VLM families, and one-click adapter export back to Hugging Face.',
    supportedFormats: ['Safetensors', 'LoRA', 'QLoRA (2/3/4/5/6/8-bit)', 'GGUF/vLLM export', 'Alpaca/ShareGPT'],
    hardwareRequirements: {
      cpu: 'Linux or Windows',
      ram: '16–64 GB RAM',
      vram: '8 GB–80 GB+ GPU',
      gpuSupport: 'NVIDIA CUDA, Huawei Ascend NPU, AMD ROCm',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install llamafactory',
    dockerCommand: 'docker run --gpus all -p 7860:7860 hiyouga/llamafactory:latest',
    codeExample: `# Launch the interactive LLaMA Board WebUI
llamafactory-cli webui

# Or run CLI training via config YAML
llamafactory-cli train examples/train_lora/llama3_lora_sft.yaml`,
    shortDescription:
      'Accessible WebUI + CLI supporting pretraining, SFT, DPO, PPO, and multimodal fine-tuning across 100+ model families.',
    fullDescription:
      'LLaMA-Factory bridges the gap between research libraries and accessible tooling by bundling a Gradio-based WebUI ("LLaMA Board") alongside a powerful CLI. Non-specialists can pick a Hugging Face model, select a dataset, tune QLoRA/DPO parameters, monitor real-time loss curves, and chat with the fine-tuned checkpoint straight from their browser.\n\nUnder the hood, it integrates Unsloth, Liger Kernel, FlashAttention-2, DeepSpeed, and vLLM, making it capable of scaling from single-GPU experiments to cluster production runs.',
    architectureHighlights:
      'Unified model-template registry spanning 100+ architectures paired with a Gradio WebUI, YAML CLI runner, and pluggable acceleration backends (Unsloth, DeepSpeed, vLLM).',
    features: [
      'Zero-code Gradio WebUI (`LLaMA Board`) with live loss charts and built-in chat evaluation',
      'Supports 100+ LLMs & Vision-Language Models (Llama, Qwen, DeepSeek, Mistral, Gemma, Yi)',
      'Covers Pretraining, SFT, Reward Modeling, PPO, DPO, KTO, and ORPO',
      'Optional Unsloth, FlashAttention-2, DeepSpeed, and vLLM integrations',
    ],
    useCases: [
      'Allowing ML teams and domain experts to fine-tune models visually via browser UI',
      'Quickly testing whether a 7B model solves a domain task before writing custom code',
      'Evaluating before-and-after chat behavior side by side inside LLaMA Board',
    ],
    pros: [
      'Easiest GUI for non-CLI engineers to start fine-tuning open models',
      'Supports both CLI automation and interactive browser control',
    ],
    limitations: [
      'Large config surface area across 100+ model templates',
    ],
    faqs: [
      {
        q: 'Can I train multimodal vision models in LLaMA-Factory?',
        a: 'Yes, recent releases support fine-tuning vision-language models like Qwen2-VL / Qwen2.5-VL and Llama Vision alongside text LLMs.',
      },
    ],
  },
  {
    id: 'bitsandbytes',
    slug: 'bitsandbytes',
    name: 'bitsandbytes',
    tagline: 'Lightweight 8-bit and 4-bit (NF4/FP4) quantization kernels powering QLoRA and low-VRAM model loading.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'bitsandbytes Foundation (originally Tim Dettmers)',
    releaseYear: 2021,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / C++ / CUDA',
    techStack: ['Python', 'C++', 'CUDA', 'NF4', '8-bit AdamW', 'Transformers', 'PEFT'],
    deployment: ['Python Library'],
    replaces: 'Prohibitive FP16/BF16 Memory Requirements',
    website: 'https://huggingface.co/docs/bitsandbytes',
    githubRepo: 'https://github.com/bitsandbytes-foundation/bitsandbytes',
    docsUrl: 'https://huggingface.co/docs/bitsandbytes/main/en/index',
    huggingfaceUrl: 'https://huggingface.co/docs/bitsandbytes',
    huggingfaceIntegration:
      'Built directly into Hugging Face `transformers` (`BitsAndBytesConfig(load_in_4bit=True)`) and `diffusers` as the standard on-the-fly quantization backend.',
    supportedFormats: ['NF4', 'FP4', 'LLM.int8()', '8-bit paged optimizers'],
    hardwareRequirements: {
      cpu: 'Linux / Windows x86_64',
      ram: '8 GB+ RAM',
      vram: '6 GB+ GPU (makes 7B–70B models fit in dramatically smaller VRAM)',
      gpuSupport: 'NVIDIA CUDA, expanding multi-backend support (AMD ROCm, Intel XPU, CPU)',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install bitsandbytes',
    dockerCommand: 'docker run --gpus all -it python:3.11-slim bash -c "pip install bitsandbytes transformers && python3"',
    codeExample: `from transformers import AutoModelForCausalLM, BitsAndBytesConfig

bnb_config = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4")
model = AutoModelForCausalLM.from_pretrained("Qwen/Qwen2.5-7B-Instruct", quantization_config=bnb_config)`,
    shortDescription:
      'The quantization library that unlocked QLoRA—letting developers load and fine-tune huge LLMs in 4-bit NF4 on a single GPU.',
    fullDescription:
      'Before bitsandbytes introduced `LLM.int8()` and 4-bit NormalFloat (`NF4`) with QLoRA, fine-tuning a 65B model required an entire rack of enterprise GPUs. bitsandbytes compresses frozen linear weights on the fly into 8-bit or 4-bit blocks while keeping sensitive outlier channels and paged optimizers stable.\n\nBecause it integrates cleanly with Hugging Face `BitsAndBytesConfig`, developers don’t even need pre-quantized checkpoints—any standard BF16/FP16 Safetensors model on the Hub shrinks by ~3–4x during loading.',
    architectureHighlights:
      'Block-wise 4-bit NormalFloat (NF4) double-quantization kernels, `LLM.int8()` mixed-precision outlier decomposition, and paged 8-bit AdamW optimizers.',
    features: [
      'On-the-fly 4-bit NF4 and 8-bit quantization without separate pre-quantization steps',
      'Paged 8-bit AdamW optimizers prevent out-of-memory spikes during long-context training',
      'Native `BitsAndBytesConfig` integration inside Transformers and Diffusers',
      'Powers QLoRA fine-tuning across PEFT, TRL, Unsloth, and Axolotl',
    ],
    useCases: [
      'Loading 8B–32B Hugging Face models onto single 8–24 GB VRAM GPUs',
      'Fine-tuning large models with QLoRA on consumer RTX cards or free Colab instances',
      'Cutting optimizer memory usage with 8-bit `paged_adamw_8bit`',
    ],
    pros: [
      'Zero calibration dataset required — works instantly on any HF checkpoint',
      'MIT licensed and built straight into Transformers',
    ],
    limitations: [
      'Batch inference throughput is slower than specialized AWQ/GPTQ/FP8 kernels in vLLM',
    ],
    faqs: [
      {
        q: 'Do I need special quantized weights to use bitsandbytes?',
        a: 'No. You can quantize any standard FP16/BF16 Hugging Face model on the fly when calling `from_pretrained()`.',
      },
    ],
  },
  {
    id: 'optimum',
    slug: 'optimum',
    name: 'Hugging Face Optimum',
    tagline: 'Hardware acceleration and export bridge connecting Hugging Face models to ONNX Runtime, TensorRT, OpenVINO, and Habana.',
    sector: 'Fine-Tuning & Model Optimization',
    sectorSlug: 'fine-tuning-optimization',
    maintainer: 'Hugging Face',
    releaseYear: 2021,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'ONNX Runtime', 'OpenVINO', 'TensorRT-LLM', 'Intel Xeon/NPU', 'AMD'],
    deployment: ['Python Library', 'Edge / CPU / NPU / Cloud'],
    replaces: 'Vendor-Specific Proprietary Export Scripts',
    website: 'https://huggingface.co/docs/optimum',
    githubRepo: 'https://github.com/huggingface/optimum',
    docsUrl: 'https://huggingface.co/docs/optimum/index',
    huggingfaceUrl: 'https://huggingface.co/docs/optimum',
    huggingfaceIntegration:
      'Provides drop-in `ORTModelForCausalLM`, `ORTModelForFeatureExtraction`, and `optimum-cli export` so Hugging Face models run across ONNX, OpenVINO, and TensorRT with minimal code changes.',
    supportedFormats: ['ONNX', 'OpenVINO IR', 'TensorRT', 'INT8/INT4 quantized ONNX'],
    hardwareRequirements: {
      cpu: 'x86_64 or ARM64 (ideal for CPU / edge NPU optimization)',
      ram: '8 GB+ RAM',
      vram: 'Optional (accelerates CPU, NPU, and GPU inference)',
      gpuSupport: 'CPU, NVIDIA TensorRT, Intel OpenVINO/Gaudi, ONNX Runtime',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install "optimum[onnxruntime]"',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install optimum[onnxruntime] && optimum-cli --help"',
    codeExample: `# Export a Hugging Face embedding or LLM model to ONNX
optimum-cli export onnx --model BAAI/bge-small-en-v1.5 ./bge_onnx/

# Run optimized inference with drop-in Transformers API
from optimum.onnxruntime import ORTModelForFeatureExtraction
model = ORTModelForFeatureExtraction.from_pretrained("./bge_onnx/")`,
    shortDescription:
      'Official Hugging Face toolkit to export, quantize, and accelerate Transformers models on ONNX Runtime, OpenVINO, and edge devices.',
    fullDescription:
      'While PyTorch excels at flexibility, production deployments on CPUs, browsers (via Transformers.js/ONNX), Intel NPUs, or specialized accelerators often demand graph-compiled runtimes. Hugging Face Optimum bridges `transformers` and `diffusers` cleanly to ONNX Runtime, Intel OpenVINO, NVIDIA TensorRT, and AMD/Habana hardware.\n\nIts CLI (`optimum-cli export onnx`) turns complex Torch-to-ONNX graph tracing and dynamic/static INT8 quantization into a one-line step, while preserving familiar `from_pretrained` inference APIs.',
    architectureHighlights:
      'Modular backend adapters (`optimum-onnx`, `optimum-intel`, `optimum-nvidia`, `optimum-habana`) wrapping graph export, operator fusion, and INT8/INT4 quantization.',
    features: [
      'One-command ONNX / OpenVINO export via `optimum-cli` for LLMs, embeddings, and vision models',
      'Drop-in `ORTModelFor*` classes preserving standard Hugging Face pipelines',
      'Dynamic and static INT8 quantization for fast CPU inference without GPUs',
      'Cleanly feeds client-side WebGPU/WASM deployments (Transformers.js) via ONNX exports',
    ],
    useCases: [
      'Running fast CPU-only BERT embeddings and rerankers in microservices without paying for GPUs',
      'Exporting custom Hugging Face models to ONNX for WebGPU/Transformers.js or mobile apps',
      'Deploying hardware-tuned inference on Intel Xeon/NPU or NVIDIA TensorRT',
    ],
    pros: [
      'Eliminates painful manual ONNX graph exporting & KV-cache wiring',
      'Big CPU speedups for encoder/embedding models',
    ],
    limitations: [
      'Hardware-specific subpackages (`optimum-intel`, `optimum-nvidia`) have separate install extras',
    ],
    faqs: [
      {
        q: 'When should I export a Hugging Face model to ONNX with Optimum?',
        a: 'Whenever you want fast CPU inference (such as embeddings/classifiers without GPUs), C++/Rust/Java deployment, or browser execution via Transformers.js.',
      },
    ],
  },
];
