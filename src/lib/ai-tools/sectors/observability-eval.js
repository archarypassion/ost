export const OBSERVABILITY_EVAL_TOOLS = [
  {
    id: 'langfuse',
    slug: 'langfuse',
    name: 'Langfuse',
    tagline: 'Open-source LLM engineering platform for tracing, prompt management, latency/cost analytics, and evaluations.',
    sector: 'LLM Observability & Evaluation',
    sectorSlug: 'observability-eval',
    maintainer: 'Langfuse',
    releaseYear: 2023,
    license: 'MIT (Core)',
    licenseType: 'Permissive',
    primaryLanguage: 'TypeScript / Python',
    techStack: ['TypeScript', 'Next.js', 'PostgreSQL', 'ClickHouse', 'Redis', 'S3/MinIO', 'OpenTelemetry'],
    deployment: ['Docker Compose', 'Kubernetes / Helm', 'Langfuse Cloud'],
    replaces: 'LangSmith, Closed LLM Tracing SaaS',
    website: 'https://langfuse.com',
    githubRepo: 'https://github.com/langfuse/langfuse',
    docsUrl: 'https://langfuse.com/docs',
    huggingfaceUrl: 'https://langfuse.com/docs/integrations/huggingface',
    huggingfaceIntegration:
      'Provides native trace instrumentation callbacks for Hugging Face `InferenceClient`, `smolagents` (via OpenTelemetry), LangChain, LlamaIndex, and LiteLLM.',
    supportedFormats: ['OpenTelemetry (OTel)', 'Python/JS SDKs', 'Prompt Versioning', 'LLM-as-a-Judge Evals', 'Datasets'],
    hardwareRequirements: {
      cpu: '2–4+ vCPU server',
      ram: '4–8 GB+ RAM (hosts web app, Postgres, ClickHouse, Redis, MinIO)',
      vram: 'None (observability control plane)',
      gpuSupport: 'N/A',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install langfuse',
    dockerCommand: 'git clone https://github.com/langfuse/langfuse.git && cd langfuse && docker compose up -d',
    codeExample: `from langfuse import observe

@observe()
def run_rag_pipeline(question: str):
    # Every nested LLM call, retrieval span, token count, and latency is traced automatically
    return {"answer": "Traced locally in self-hosted Langfuse"}`,
    shortDescription:
      'MIT-core open-source LLM observability suite capturing nested agent traces, prompt versions, token costs, and production evaluations.',
    fullDescription:
      'Once an AI app moves past a toy script into multi-step RAG or tool-calling agents, debugging why an answer went wrong—or why latency spiked—becomes impossible without trace visibility. Langfuse provides deep, nested trace trees showing every prompt, retrieved document chunk, tool output, model latency, and user feedback score.\n\nIts self-hostable MIT-core architecture embraces OpenTelemetry natively (integrating cleanly with Hugging Face `smolagents`, LiteLLM, LangGraph, and LlamaIndex) while adding centralized prompt version control and dataset evaluation runs.',
    architectureHighlights:
      'Next.js web UI + async ingestion worker storing high-volume OpenTelemetry trace events in ClickHouse alongside transactional metadata in PostgreSQL and blob storage.',
    features: [
      'Deep nested trace trees for multi-step agents, RAG retrieval spans, and tool calls',
      'OpenTelemetry native instrumentation (works automatically with `smolagents`, LiteLLM, Pydantic AI)',
      'Versioned Prompt Management API so teams iterate prompts without redeploying code',
      'LLM-as-a-Judge evaluations, user thumbs-up/down scores, and regression datasets',
    ],
    useCases: [
      'Debugging production agent loops and identifying slow retrieval or model hops',
      'Tracking private token usage and cost across internal vLLM/Ollama/API deployments',
      'Converting real failing production traces into regression evaluation datasets',
    ],
    pros: [
      'Core product is MIT licensed and self-hostable with OpenTelemetry standards',
      'Cleanest tracing UX for multi-step agents and prompt versioning',
    ],
    limitations: [
      'Langfuse v3 self-hosting requires Postgres + ClickHouse + Redis + S3/MinIO containers',
    ],
    faqs: [
      {
        q: 'Can Langfuse trace local Ollama and Hugging Face `smolagents` runs?',
        a: 'Yes! Connect Langfuse via its OpenTelemetry endpoint or Python `@observe()` decorator to capture every local model call privately.',
      },
    ],
  },
  {
    id: 'promptfoo',
    slug: 'promptfoo',
    name: 'Promptfoo',
    tagline: 'CLI-first LLM evaluation, prompt testing matrix, and automated AI security red-teaming suite.',
    sector: 'LLM Observability & Evaluation',
    sectorSlug: 'observability-eval',
    maintainer: 'Promptfoo',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'TypeScript',
    techStack: ['Node.js', 'TypeScript', 'YAML Configs', 'CI/CD Matrix', 'Red Teaming', 'OpenAI/HF/Ollama'],
    deployment: ['CLI (`npx promptfoo`)', 'GitHub Actions / CI', 'Local Web Viewer'],
    replaces: 'Manual Spreadsheet Prompt Comparisons & Paid AI Security Scanners',
    website: 'https://www.promptfoo.dev',
    githubRepo: 'https://github.com/promptfoo/promptfoo',
    docsUrl: 'https://www.promptfoo.dev/docs/intro/',
    huggingfaceUrl: 'https://www.promptfoo.dev/docs/providers/huggingface/',
    huggingfaceIntegration:
      'Built-in `huggingface:text-generation:...` and `huggingface:feature-extraction:...` providers plus Ollama and vLLM support to benchmark open Hugging Face models side by side.',
    supportedFormats: ['promptfooconfig.yaml', 'Assertions (JSON/JS/LLM-rubric/Cosine)', 'OWASP LLM Red Team Probes'],
    hardwareRequirements: {
      cpu: 'Any machine with Node.js',
      ram: '512 MB+ RAM',
      vram: 'None (calls local Ollama/vLLM/HF or remote APIs)',
      gpuSupport: 'Via evaluated local or remote models',
      difficulty: 'Beginner',
    },
    installCommand: 'npm install -g promptfoo',
    dockerCommand: 'docker run --rm -it node:22-slim npx promptfoo@latest eval',
    codeExample: `# Compare two Hugging Face / Ollama models across test prompts in promptfooconfig.yaml:
npx promptfoo@latest eval
npx promptfoo@latest view   # Opens local side-by-side matrix UI`,
    shortDescription:
      'Fast MIT CLI tool for running automated prompt regression tests, comparing open vs closed models side by side, and red-teaming for jailbreaks.',
    fullDescription:
      'Prompt changes frequently fix one edge case while silently breaking ten others. Promptfoo brings disciplined software unit testing and CI/CD gates to LLM engineering. From a simple `promptfooconfig.yaml`, developers run matrices across prompts, variables, and multiple models (such as comparing Qwen-2.5 vs Llama-3.1 vs GPT-4o) and assert strict JSON validity, regex matches, semantic similarity, or LLM-graded rubrics.\n\nBeyond quality checks, Promptfoo features a major open-source AI Red Teaming engine that probes chatbots and agents for prompt injection, PII leaks, and jailbreaks before shipping.',
    architectureHighlights:
      'Local-first Node.js evaluation runner with deterministic response caching, assertion pipeline, OWASP LLM vulnerability probe generator, and browser matrix UI.',
    features: [
      'Side-by-side matrix comparing multiple prompts and models (Hugging Face, Ollama, vLLM, APIs)',
      'Rich assertions: JSON schema, exact/contains, Python/JS scripts, cosine similarity, LLM rubrics',
      'Automated LLM Red Teaming for prompt injection, jailbreaks, and data leakage',
      'Zero external cloud dependency — caches results locally and integrates cleanly in GitHub Actions',
    ],
    useCases: [
      'Testing whether a smaller self-hosted Qwen/Llama model matches a cloud API on your exact tasks',
      'Running automated prompt regression & security red-teaming checks in CI/CD PRs',
    ],
    pros: [
      'Zero vendor lock-in: runs 100% locally via `npx promptfoo` and MIT licensed',
      'Combines functional regression testing and security red-teaming in one tool',
    ],
    limitations: [
      'Primarily an offline/CI evaluation tool rather than a live production APM tracer (pair with Langfuse)',
    ],
    faqs: [
      {
        q: 'Can Promptfoo evaluate local Ollama and Hugging Face models?',
        a: 'Yes, configure `ollama:chat:...`, `vllm:...`, or `huggingface:text-generation:...` right in `providers:` inside `promptfooconfig.yaml`.',
      },
    ],
  },
  {
    id: 'ragas',
    slug: 'ragas',
    name: 'Ragas',
    tagline: 'Open-source evaluation framework for measuring RAG faithfulness, context recall, and synthetic test generation.',
    sector: 'LLM Observability & Evaluation',
    sectorSlug: 'observability-eval',
    maintainer: 'Exploding Gradients',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Hugging Face Embeddings', 'LangChain/LlamaIndex', 'Async Evals', 'Synthetic Testsets'],
    deployment: ['Python Library'],
    replaces: 'Subjective "Vibe-Check" RAG Tuning',
    website: 'https://docs.ragas.io',
    githubRepo: 'https://github.com/explodinggradients/ragas',
    docsUrl: 'https://docs.ragas.io',
    huggingfaceUrl: 'https://docs.ragas.io/en/stable/howtos/customizations/customize_models/',
    huggingfaceIntegration:
      'Works with Hugging Face open-weights LLMs and embeddings (via `LangchainLLMWrapper` / `HuggingfaceEmbeddings` or local Ollama/vLLM) plus synthetic testsets exportable to Hugging Face Datasets.',
    supportedFormats: ['Faithfulness', 'Answer Relevancy', 'Context Precision/Recall', 'Agent Tool Accuracy', 'Pandas/HF Datasets'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '1 GB+ RAM',
      vram: 'None if using remote judge APIs; GPU recommended if running local judge LLMs',
      gpuSupport: 'Via configured evaluator LLM/embedding backend',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install ragas',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install ragas && python3"',
    codeExample: `from ragas import SingleTurnSample
from ragas.metrics import Faithfulness

# Score whether an answer stays strictly grounded in retrieved RAG context
sample = SingleTurnSample(
    user_input="What license does Docling use?",
    response="Docling uses the MIT license.",
    retrieved_contexts=["Docling is an MIT-licensed document conversion library."],
)`,
    shortDescription:
      'Industry-standard Python library for quantifying RAG retrieval accuracy, hallucination faithfulness, and generating synthetic Q&A test sets.',
    fullDescription:
      'Improving a RAG pipeline without objective numbers turns every chunk-size or reranker tweak into guesswork. Ragas (Retrieval Augmented Generation Assessment) breaks RAG quality down into measurable component metrics: **Context Precision** & **Context Recall** (did the vector DB retrieve the right facts?) and **Faithfulness** & **Response Relevancy** (did the LLM stick strictly to retrieved facts without hallucinating?).\n\nIt also generates synthetic multi-hop question-answer test sets directly from raw enterprise documents so teams can score RAG pipelines even before collecting real user queries.',
    architectureHighlights:
      'Component-wise async evaluation metrics separating retrieval quality from generator faithfulness, paired with knowledge-graph synthetic testset generation.',
    features: [
      'Component metrics isolating retriever failures (Precision/Recall) from LLM hallucinations (Faithfulness)',
      'Reference-free metrics work even when golden human labels don’t exist yet',
      'Synthetic testset generator creates diverse single-hop & multi-hop Q&A benchmarks from your docs',
      'Works with custom local judge LLMs (vLLM/Ollama/Hugging Face) and embeddings',
    ],
    useCases: [
      'Comparing Qdrant hybrid search vs plain dense search objectively across 100 test questions',
      'Gating RAG chunker or embedding-model upgrades in ML pipelines before production',
    ],
    pros: [
      'Separates retrieval metrics from generation metrics so you fix the right layer',
      'Apache-2.0 open source and integrates cleanly with LlamaIndex, LangChain, and Langfuse',
    ],
    limitations: [
      'LLM-as-a-Judge metrics require a capable reasoning model as evaluator for reliable scores',
    ],
    faqs: [
      {
        q: 'Can Ragas run evaluations using local open-weights models instead of OpenAI?',
        a: 'Yes! Wrap any local vLLM, Ollama, or Hugging Face endpoint using `LangchainLLMWrapper` or `LlamaIndexLLMWrapper` as the Ragas evaluator LLM.',
      },
    ],
  },
];
