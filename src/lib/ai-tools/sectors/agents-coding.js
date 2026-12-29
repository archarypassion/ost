export const AGENTS_CODING_TOOLS = [
  {
    id: 'dify',
    slug: 'dify',
    name: 'Dify',
    tagline: 'Visual LLMOps platform combining AI workflow orchestration, RAG pipelines, agent tools, and model management.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'LangGenius (Dify)',
    releaseYear: 2023,
    license: 'Dify Open Source License',
    licenseType: 'Source-Available',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'Flask', 'Next.js', 'PostgreSQL', 'Redis', 'Weaviate/Qdrant/PGVector'],
    deployment: ['Docker Compose', 'Kubernetes / Helm'],
    replaces: 'Zapier AI, Closed Prompt/Agent SaaS Builders',
    website: 'https://dify.ai',
    githubRepo: 'https://github.com/langgenius/dify',
    docsUrl: 'https://docs.dify.ai',
    huggingfaceUrl: 'https://docs.dify.ai/en/guides/model-configuration/hugging-face',
    huggingfaceIntegration:
      'Includes a native Hugging Face plugin/provider connecting directly to Hugging Face Hub Endpoints, TGI, and Inference API alongside Ollama, vLLM, and OpenAI.',
    supportedFormats: ['Visual Workflow DSL (YAML)', 'OpenAI-compatible APIs', 'RAG Chunking', 'MCP / OpenAPI Tools'],
    hardwareRequirements: {
      cpu: '2+ vCPU Linux / macOS / WSL2 host',
      ram: '4 GB minimum (8 GB+ RAM recommended for full Docker Compose stack)',
      vram: 'None for Dify UI itself (connects to local Ollama/vLLM or remote APIs)',
      gpuSupport: 'Delegates GPU work to connected inference providers',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'git clone https://github.com/langgenius/dify.git && cd dify/docker && docker compose up -d',
    dockerCommand: 'docker compose up -d',
    codeExample: `# Publish any Dify visual workflow and call it as a production REST API:
curl -X POST http://localhost/v1/workflows/run \\
  -H "Authorization: Bearer app-YOUR_DIFY_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"inputs":{"topic":"Open-Source AI"},"response_mode":"blocking","user":"dev-1"}'`,
    shortDescription:
      'Visual LLMOps workspace to design RAG chatbots, multi-branch AI workflows, and tool-using agents and publish them as APIs.',
    fullDescription:
      'Dify combines visual workflow building with Backend-as-a-Service LLMOps so product teams can design, test, and ship AI applications without wiring glue code from scratch. Inside its drag-and-drop canvas, engineers chain LLM nodes, knowledge-base retrievers, code blocks, HTTP requests, and conditional branches.\n\nEvery workflow immediately publishes as both a hosted chat web app and a versioned REST API, backed by built-in prompt logs, dataset management, and direct Hugging Face / Ollama / vLLM model plugins.',
    architectureHighlights:
      'Python API + Celery async workers + Next.js visual workflow studio backed by PostgreSQL, Redis, sandboxed Python/JS code runner, and pluggable vector stores.',
    features: [
      'Visual workflow canvas with LLM, RAG, Code, Loop, and HTTP integration nodes',
      'Built-in RAG ingestion supporting PDFs, Notion, web sync, and hybrid reranking',
      'Native Hugging Face, Ollama, vLLM, and LiteLLM model provider plugins',
      'One-click publishing as embeddable chatbots or authenticated REST APIs',
      'Built-in log inspection, annotation feedback, and YAML DSL export/import',
    ],
    useCases: [
      'Building internal customer support, triage, and knowledge-base agents visually',
      'Collaborating between product managers and engineers on prompt workflows',
      'Publishing self-hosted AI microservices powered by private vLLM or Hugging Face endpoints',
    ],
    pros: [
      'Complete visual LLMOps suite (prompts + RAG + workflows + API publishing)',
      'Clean DSL export/import makes workflows portable across staging and production',
    ],
    limitations: [
      'Uses Dify Open Source License (Apache 2.0 base with multi-tenant/commercial logo & SaaS restrictions — verify before selling hosted multi-tenant SaaS)',
    ],
    faqs: [
      {
        q: 'Can Dify connect to Hugging Face and Ollama models?',
        a: 'Yes. Dify provides built-in provider plugins for Hugging Face, Ollama, vLLM, LocalAI, and OpenAI-compatible servers.',
      },
    ],
  },
  {
    id: 'langchain',
    slug: 'langchain',
    name: 'LangChain',
    tagline: 'Modular open-source framework of standardized interfaces, integrations, and chains for LLM applications.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'LangChain AI',
    releaseYear: 2022,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'TypeScript', 'LCEL', 'Pydantic', 'HuggingFacePipeline', 'MCP'],
    deployment: ['Python Package', 'TypeScript / JS Package'],
    replaces: 'Vendor-Locked Cloud Assistant SDKs',
    website: 'https://www.langchain.com',
    githubRepo: 'https://github.com/langchain-ai/langchain',
    docsUrl: 'https://python.langchain.com/docs/introduction/',
    huggingfaceUrl: 'https://python.langchain.com/docs/integrations/providers/huggingface/',
    huggingfaceIntegration:
      'Maintains the official `langchain-huggingface` package offering `ChatHuggingFace`, `HuggingFaceEndpoint`, `HuggingFacePipeline`, and `HuggingFaceEmbeddings` directly against Hub models.',
    supportedFormats: ['LCEL Runnables', 'Structured JSON / Pydantic outputs', 'Tool calling', 'Streaming'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: 'Minimal (depends on whether running local `HuggingFacePipeline` or calling APIs)',
      vram: 'Optional (if running local Hugging Face pipelines in-process)',
      gpuSupport: 'Via `langchain-huggingface` / Ollama / vLLM integrations',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install langchain langchain-huggingface',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install langchain langchain-huggingface && python3"',
    codeExample: `from langchain_huggingface import HuggingFaceEmbeddings

# Run open-source Hugging Face embeddings seamlessly inside LangChain
embedder = HuggingFaceEmbeddings(model_name="BAAI/bge-small-en-v1.5")
vector = embedder.embed_query("Open-source AI RAG stack")`,
    shortDescription:
      'Huge ecosystem of standardized LLM, embedding, retriever, and tool integrations spanning Python and TypeScript.',
    fullDescription:
      'LangChain popularized composable LLM engineering by introducing shared interfaces across chat models, vector stores, document loaders, embeddings, and tool schemas. Its `langchain-core` Runnable protocol lets developers swap providers—moving from OpenAI to `langchain-huggingface`, Ollama, or vLLM—without rewriting chain logic.\n\nWhile complex stateful agent loops now primarily live in its sister project LangGraph, LangChain remains one of the broadest integration hubs connecting models to hundreds of databases and APIs.',
    architectureHighlights:
      'Decoupled `langchain-core` Runnable composition interfaces paired with modular provider packages (`langchain-huggingface`, `langchain-ollama`, `langchain-qdrant`).',
    features: [
      'Official `langchain-huggingface` package for local Transformers & Hub Inference APIs',
      'Hundreds of pre-built document loaders, text splitters, and vector-store connectors',
      'Consistent `.with_structured_output()` and `.bind_tools()` abstractions across models',
      'Available in both Python and TypeScript/JavaScript (`@langchain/core`)',
    ],
    useCases: [
      'Rapidly wiring together document loaders, Hugging Face embeddings, and vector search',
      'Keeping enterprise LLM apps provider-agnostic across open and proprietary endpoints',
    ],
    pros: [
      'Unmatched integration catalog across vector DBs, loaders, and model providers',
      'Permissive MIT license across core and partner packages',
    ],
    limitations: [
      'Layered abstractions can feel verbose for simple direct API calls',
    ],
    faqs: [
      {
        q: 'What is the difference between LangChain and LangGraph?',
        a: 'LangChain provides model/tool/retriever building blocks and linear chains; LangGraph builds on it for stateful, cyclic multi-step agent graphs with memory and persistence.',
      },
    ],
  },
  {
    id: 'langgraph',
    slug: 'langgraph',
    name: 'LangGraph',
    tagline: 'Stateful, graph-based orchestration framework for building durable, controllable multi-step AI agents.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'LangChain AI',
    releaseYear: 2024,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'TypeScript', 'StateGraph', 'Checkpointing', 'Human-in-the-Loop', 'Streaming'],
    deployment: ['Python / Node.js', 'Docker / Self-Hosted Server'],
    replaces: 'Closed Stateful Assistant & Thread APIs',
    website: 'https://www.langchain.com/langgraph',
    githubRepo: 'https://github.com/langchain-ai/langgraph',
    docsUrl: 'https://langchain-ai.github.io/langgraph/',
    huggingfaceUrl: 'https://huggingface.co/learn/agents-course/en/unit2/langgraph/introduction',
    huggingfaceIntegration:
      'Featured directly in the official Hugging Face Agents Course and works seamlessly with `ChatHuggingFace`, vLLM, and Ollama tool-calling models as graph nodes.',
    supportedFormats: ['StateGraph', 'Conditional Edges', 'SQLite/Postgres Checkpointers', 'Token & State Streaming'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '512 MB+ RAM',
      vram: 'None (calls local or hosted LLM APIs)',
      gpuSupport: 'Orchestration layer (works with any GPU-backed model endpoint)',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install langgraph',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install langgraph && python3"',
    codeExample: `from langgraph.graph import StateGraph, START, END
from typing import TypedDict

class AgentState(TypedDict):
    query: str
    answer: str

graph = StateGraph(AgentState)
graph.add_node("solve", lambda s: {"answer": f"Processed: {s['query']}"})
graph.add_edge(START, "solve")
graph.add_edge("solve", END)
app = graph.compile()`,
    shortDescription:
      'Deterministic state-machine agent runtime supporting cycles, persistent memory checkpoints, retries, and human approvals.',
    fullDescription:
      'Simple prompt chains fail when agents need loops, reflection, parallel sub-agents, or pausing mid-execution for human approval. LangGraph models AI workflows explicitly as directed cyclic graphs (`StateGraph`) where typed state flows across nodes and conditional edges.\n\nIts built-in checkpointing layer persists state to SQLite or PostgreSQL after every node step, enabling "time-travel" debugging, fault recovery, and human-in-the-loop interrupts.',
    architectureHighlights:
      'Pregel-inspired superstep graph execution runtime with typed shared state reducers, durable checkpointers, and token-by-token sub-graph streaming.',
    features: [
      'Explicit control over loops, branching, tool retries, and multi-agent handoffs',
      'Built-in persistent checkpointing (SQLite/PostgreSQL) for multi-day long-running workflows',
      'First-class Human-in-the-Loop (`interrupt()`) pause and resume before sensitive tool calls',
      'Works standalone without requiring heavy LangChain prompt templates',
    ],
    useCases: [
      'Complex research, coding, and support agents requiring verification loops and human sign-off',
      'Multi-agent supervisor hierarchies sharing structured state safely',
    ],
    pros: [
      'Far more predictable and debuggable than opaque autonomous agent loops',
      'MIT license with strong durable execution primitives',
    ],
    limitations: [
      'Requires explicit state schema and graph thinking vs single-function script agents',
    ],
    faqs: [
      {
        q: 'Can I use LangGraph with local Ollama or Hugging Face models?',
        a: 'Yes. Each graph node is standard Python/TS code and can call Hugging Face, Ollama, vLLM, or LiteLLM directly.',
      },
    ],
  },
  {
    id: 'smolagents',
    slug: 'smolagents',
    name: 'Hugging Face smolagents',
    tagline: 'Minimalist open-source Python agent library built by Hugging Face around code-first `CodeAgent` execution.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'Hugging Face',
    releaseYear: 2024,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Hugging Face Hub', 'InferenceClientModel', 'TransformersModel', 'LiteLLM', 'E2B/Docker Sandbox'],
    deployment: ['Python Library', 'Hugging Face Spaces'],
    replaces: 'Bloated Agent Frameworks',
    website: 'https://huggingface.co/docs/smolagents',
    githubRepo: 'https://github.com/huggingface/smolagents',
    docsUrl: 'https://huggingface.co/docs/smolagents/index',
    huggingfaceUrl: 'https://huggingface.co/docs/smolagents',
    huggingfaceIntegration:
      'Built by Hugging Face with native `InferenceClientModel`, `TransformersModel`, Hub Spaces tool loading (`Tool.from_space`), and `push_to_hub()` sharing for reusable agent tools.',
    supportedFormats: ['CodeAgent (Python actions)', 'ToolCallingAgent (JSON)', 'MCP Tools', 'Hub Spaces Tools'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: 'Minimal (or GPU if running `TransformersModel` in-process)',
      vram: 'Optional (uses Hugging Face Inference API, Ollama, LiteLLM, or local Transformers)',
      gpuSupport: 'Optional via `TransformersModel` / local servers',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install smolagents',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install smolagents && python3"',
    codeExample: `from smolagents import CodeAgent, InferenceClientModel, DuckDuckGoSearchTool

# Native Hugging Face CodeAgent writing Python actions directly
agent = CodeAgent(
    tools=[DuckDuckGoSearchTool()],
    model=InferenceClientModel(model_id="Qwen/Qwen2.5-Coder-32B-Instruct"),
)
print(agent.run("Find the latest Hugging Face Transformers release highlights."))`,
    shortDescription:
      'Ultra-clean ~1,000-line agent library from Hugging Face where agents think and call tools directly in executable Python code.',
    fullDescription:
      'Created by Hugging Face, `smolagents` challenges the complexity of heavyweight agent frameworks. Its core insight is `CodeAgent`: instead of forcing LLMs to emit verbose nested JSON for every multi-step tool call, the agent writes concise Python snippets inside a sandboxed interpreter—natively supporting loops, variables, and composing multiple tools in a single step.\n\nIt integrates directly with Hugging Face Hub Models (`InferenceClientModel`), local `TransformersModel`, LiteLLM/Ollama, MCP servers, and even Hugging Face Spaces as tools.',
    architectureHighlights:
      'Compact Python agent loop supporting both `CodeAgent` (AST-checked / Docker / E2B sandboxed Python actions) and traditional `ToolCallingAgent`, tightly wired to Hugging Face Hub.',
    features: [
      '`CodeAgent` cuts LLM steps and tokens by expressing multi-tool logic directly in Python',
      'Built-in `InferenceClientModel` and local `TransformersModel` for Hugging Face models',
      'Import any Hugging Face Space straight as an agent tool via `Tool.from_space()`',
      'Supports secure sandboxed code execution (Docker, E2B, Pyodide/Blaxel) and MCP tools',
      'Share custom agents and tools directly on Hugging Face Hub with `push_to_hub()`',
    ],
    useCases: [
      'Building fast, readable AI research, data analysis, and web-search agents in under 20 lines',
      'Composing Hugging Face Spaces (image gen, TTS, OCR) inside multi-step agent pipelines',
    ],
    pros: [
      'Minimal codebase (~1k lines) makes debugging and auditing trivial',
      'Code-based actions work remarkably well with open-weights coding models like Qwen2.5-Coder',
    ],
    limitations: [
      'Always use Docker/E2B sandboxing when executing LLM-generated Python on untrusted inputs',
    ],
    faqs: [
      {
        q: 'Why does smolagents prefer `CodeAgent` over JSON tool calls?',
        a: 'Writing Python code lets the LLM loop, filter variables, and combine multiple tool calls in one turn, using fewer LLM calls and achieving higher accuracy on complex tasks.',
      },
    ],
  },
  {
    id: 'crewai',
    slug: 'crewai',
    name: 'CrewAI',
    tagline: 'Role-based multi-agent orchestration framework and event-driven Flows built independently from scratch.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'CrewAI Inc.',
    releaseYear: 2023,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'LiteLLM', 'Pydantic', 'YAML Agents', 'MCP', 'CrewAI Flows'],
    deployment: ['Python Package', 'CLI (`crewai run`)', 'Docker'],
    replaces: 'Closed Multi-Agent SaaS Platforms',
    website: 'https://www.crewai.com',
    githubRepo: 'https://github.com/crewAIInc/crewAI',
    docsUrl: 'https://docs.crewai.com',
    huggingfaceUrl: 'https://docs.crewai.com/en/concepts/llms',
    huggingfaceIntegration:
      'Uses LiteLLM natively under the hood so any agent can run on `huggingface/...`, Ollama, or vLLM open-weights models via simple YAML or Python config.',
    supportedFormats: ['Crews (Role teams)', 'Flows (Event graphs)', 'Pydantic structured outputs', 'MCP tools'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '1 GB+ RAM',
      vram: 'None (delegates inference to Ollama, vLLM, Hugging Face, or cloud APIs)',
      gpuSupport: 'Via external LLM runtime',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install crewai',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install crewai && crewai --help"',
    codeExample: `from crewai import Agent, Task, Crew

researcher = Agent(
    role="Open-Source AI Analyst",
    goal="Summarize Hugging Face model releases",
    backstory="Technical ML engineer tracking open weights.",
    llm="ollama/qwen2.5:7b"
)
task = Task(description="Summarize benefits of Safetensors.", expected_output="3 bullet points", agent=researcher)
crew = Crew(agents=[researcher], tasks=[task])`,
    shortDescription:
      'Popular Python framework for structuring teams of specialized AI agents (researcher, writer, reviewer) alongside deterministic Flows.',
    fullDescription:
      'CrewAI models complex workflows as collaborative teams ("Crews") of specialized agents—each given a clear role, goal, backstory, tools, and memory. Alongside autonomous Crews, CrewAI Flows provide deterministic event-driven Python orchestration (`@start`, `@listen`, `@router`) for production control.\n\nRewritten independently without LangChain dependencies, CrewAI integrates LiteLLM natively so teams can assign fast local Ollama/vLLM or Hugging Face endpoints per agent.',
    architectureHighlights:
      'Standalone Python multi-agent runtime combining role-based collaborative Crews, deterministic event-driven Flows, shared memory/RAG hooks, and LiteLLM model routing.',
    features: [
      'Intuitive `Agent`, `Task`, and `Crew` abstractions with sequential or hierarchical managers',
      'Event-driven `Flows` for deterministic branching and state validation alongside agents',
      'Native LiteLLM integration supporting Hugging Face, Ollama, vLLM, and cloud LLMs',
      'Built-in `crewai create crew` CLI scaffolding with YAML agent/task definitions',
    ],
    useCases: [
      'Automating multi-step research, competitive intelligence, and report generation pipelines',
      'Assigning distinct specialized models per role (e.g., coding agent + QA reviewer agent)',
    ],
    pros: [
      'Very intuitive mental model for organizing multi-agent workflows',
      'Clean MIT core with built-in CLI scaffolding and Flows',
    ],
    limitations: [
      'Autonomous crew delegation can burn extra tokens if roles/tasks aren’t tightly scoped',
    ],
    faqs: [
      {
        q: 'Can CrewAI run completely offline with local LLMs?',
        a: 'Yes, point `llm="ollama/..."` or an OpenAI-compatible vLLM/Hugging Face TGI base URL to keep all inference local.',
      },
    ],
  },
  {
    id: 'pydantic-ai',
    slug: 'pydantic-ai',
    name: 'Pydantic AI',
    tagline: 'Type-safe Python agent framework from the Pydantic team bringing FastAPI-style ergonomics to GenAI.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'Pydantic',
    releaseYear: 2024,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Pydantic v2', 'OpenTelemetry', 'HuggingFaceModel', 'MCP', 'Type Hints'],
    deployment: ['Python Library'],
    replaces: 'Untyped Brittle Prompt/JSON Parsing Frameworks',
    website: 'https://ai.pydantic.dev',
    githubRepo: 'https://github.com/pydantic/pydantic-ai',
    docsUrl: 'https://ai.pydantic.dev',
    huggingfaceUrl: 'https://ai.pydantic.dev/models/huggingface/',
    huggingfaceIntegration:
      'Includes a built-in `HuggingFaceModel` provider supporting Hugging Face Inference Providers directly alongside Ollama, vLLM, and OpenAI-compatible servers.',
    supportedFormats: ['Pydantic Structured Outputs', 'Dependency Injection', 'Streaming validation', 'MCP', 'OpenTelemetry'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: 'Minimal (<256 MB)',
      vram: 'None (delegates inference to model providers)',
      gpuSupport: 'Via local/hosted LLM server',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install pydantic-ai',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install pydantic-ai && python3"',
    codeExample: `from pydantic import BaseModel
from pydantic_ai import Agent

class ModelSummary(BaseModel):
    name: str
    license: str
    best_for: str

agent = Agent("huggingface:Qwen/Qwen2.5-7B-Instruct", output_type=ModelSummary)
result = agent.run_sync("Summarize Hugging Face Safetensors.")`,
    shortDescription:
      'Production-first Python agent framework built by the creators of Pydantic with strict type checking, dependency injection, and schema retries.',
    fullDescription:
      'Built by the team behind Pydantic and inspired by FastAPI’s developer experience, Pydantic AI treats LLM agents like deterministic software engineering components rather than magical prompt scripts. Tools, dependency injection (`RunContext`), and structured outputs are statically type-checked before code even runs.\n\nIf an open-weights model produces malformed JSON or misses a Pydantic validator constraint, Pydantic AI automatically feeds the exact validation error back to the model and retries cleanly, while emitting standard OpenTelemetry traces.',
    architectureHighlights:
      'Async-first Python agent engine combining Pydantic v2 output validation + automatic reflection retries, FastAPI-style `deps_type` injection, and OpenTelemetry instrumentation.',
    features: [
      'First-class `HuggingFaceModel`, Ollama, vLLM, OpenAI, and Anthropic model adapters',
      'Strict Pydantic v2 structured output validation with automatic self-correction retries',
      'Clean dependency injection (`RunContext`) for unit-testing database/auth tools easily',
      'Native OpenTelemetry tracing compatible with Langfuse, Logfire, and Phoenix',
    ],
    useCases: [
      'Backend engineering teams building strongly typed AI APIs in FastAPI',
      'Reliable structured data extraction pipelines using open-weights models',
    ],
    pros: [
      'Best-in-class Python type safety, IDE autocomplete, and testability',
      'Minimal magic and MIT licensed',
    ],
    limitations: [
      'Python-only (no TypeScript version) and lacks a visual drag-and-drop canvas',
    ],
    faqs: [
      {
        q: 'Does Pydantic AI support Hugging Face models natively?',
        a: 'Yes, `pydantic-ai` ships native `HuggingFaceModel` support as well as OpenAI-compatible routing to vLLM, SGLang, and Ollama.',
      },
    ],
  },
  {
    id: 'cline',
    slug: 'cline',
    name: 'Cline',
    tagline: 'Autonomous open-source VS Code coding agent with terminal, file diff, browser, and MCP tool approvals.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'Cline Bot Inc. & community',
    releaseYear: 2024,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'TypeScript',
    techStack: ['TypeScript', 'VS Code API', 'MCP', 'Tree-sitter', 'Ollama / OpenAI / Anthropic / HF'],
    deployment: ['VS Code / Cursor / VSCodium Extension', 'CLI'],
    replaces: 'Cursor Pro / Claude Code / GitHub Copilot Workspace',
    website: 'https://cline.bot',
    githubRepo: 'https://github.com/cline/cline',
    docsUrl: 'https://docs.cline.bot',
    huggingfaceUrl: 'https://huggingface.co/models?other=conversational&sort=trending',
    huggingfaceIntegration:
      'Works directly with Hugging Face Inference Providers, Ollama (`hf.co/...` coding models like Qwen2.5-Coder / Qwen3-Coder), and local vLLM/LM Studio OpenAI endpoints.',
    supportedFormats: ['Plan/Act Modes', 'AST Code Search', 'Workspace Diffs', 'MCP Servers', 'Browser Automation'],
    hardwareRequirements: {
      cpu: 'Any VS Code-capable desktop',
      ram: '4 GB+ RAM',
      vram: 'None if calling APIs; 16–24 GB+ VRAM recommended for local 14B–32B coding models',
      gpuSupport: 'Via local Ollama / vLLM / LM Studio endpoint',
      difficulty: 'Beginner',
    },
    installCommand: 'code --install-extension saoudrizwan.claude-dev',
    dockerCommand: 'git clone https://github.com/cline/cline.git',
    codeExample: `# Connect Cline inside VS Code Settings to a local Hugging Face / Ollama endpoint:
# API Provider: Ollama (or OpenAI Compatible)
# Base URL: http://localhost:11434
# Model ID: hf.co/Qwen/Qwen2.5-Coder-14B-Instruct-GGUF`,
    shortDescription:
      'Transparent, human-in-the-loop VS Code AI coding agent that reads repos, edits multi-file diffs, runs tests, and supports local models.',
    fullDescription:
      'Cline transforms VS Code and VSCodium into an autonomous software engineering partner while keeping the developer strictly in control. Instead of blindly overwriting files, Cline operates in Plan/Act modes—inspecting project trees via AST parsing, proposing visual diffs across multiple files, executing terminal build/test commands, and even launching a headless browser to verify UI behavior.\n\nEvery file write and shell command pauses for your one-click approval (or optional rule-based auto-approve), and you choose any model backend—from local Ollama/vLLM Hugging Face coding weights to commercial APIs.',
    architectureHighlights:
      'VS Code webview + Node extension host managing workspace AST context, shadow-git checkpoints, human-approved shell/file/browser tools, and extensible MCP clients.',
    features: [
      'Model-agnostic BYOK: works with Ollama, vLLM, Hugging Face Inference, Claude, OpenAI, and DeepSeek',
      'Shadow-git Workspace Checkpoints let you snapshot and revert any agent step safely',
      'Can execute terminal commands, read compiler errors, and inspect live headless browser logs',
      'First-class Model Context Protocol (MCP) store and custom `.clinerules` instructions',
    ],
    useCases: [
      'Implementing full features and debugging test failures using private local coding models',
      'Keeping enterprise codebases out of proprietary IDE cloud subscriptions',
    ],
    pros: [
      'Apache-2.0 open source with complete visibility into prompts, diffs, and token costs',
      'Works in VS Code, VSCodium, and Windsurf without changing editors',
    ],
    limitations: [
      'Small local models (<14B) struggle with Cline’s complex multi-tool system prompts compared to 32B+ or frontier models',
    ],
    faqs: [
      {
        q: 'Can Cline run completely locally with no API fees?',
        a: 'Yes! Point Cline to a local Ollama or vLLM server running Qwen-Coder or DeepSeek weights with a 32k+ context window.',
      },
    ],
  },
  {
    id: 'aider',
    slug: 'aider',
    name: 'Aider',
    tagline: 'Git-native terminal AI pair programmer that maps entire codebases and auto-commits clean diffs.',
    sector: 'AI Agents & Coding Assistants',
    sectorSlug: 'agents-coding',
    maintainer: 'Paul Gauthier & contributors',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Tree-sitter RepoMap', 'Git', 'LiteLLM', 'Playwright', 'Whisper'],
    deployment: ['CLI (`aider`)', 'Docker'],
    replaces: 'Proprietary Terminal Coding Agents & IDE Subscriptions',
    website: 'https://aider.chat',
    githubRepo: 'https://github.com/Aider-AI/aider',
    docsUrl: 'https://aider.chat/docs/',
    huggingfaceUrl: 'https://aider.chat/docs/llms/huggingface.html',
    huggingfaceIntegration:
      'Provides official `--model huggingface/<repo>` support via LiteLLM alongside local Ollama and vLLM endpoints, and maintains widely cited LLM coding leaderboards.',
    supportedFormats: ['Git Commits & Diffs', 'Tree-sitter RepoMap', 'Architect/Editor Mode', 'Voice-to-Code'],
    hardwareRequirements: {
      cpu: 'Any macOS, Linux, or Windows terminal with Git',
      ram: '512 MB+ RAM',
      vram: 'None (routes to local Ollama/vLLM or remote APIs)',
      gpuSupport: 'Via local model server',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install aider-install && aider-install',
    dockerCommand: 'docker run -it --volume $(pwd):/app paulgauthier/aider --model ollama/qwen2.5-coder:14b',
    codeExample: `# Launch Aider in your Git repo using a Hugging Face or local Ollama model
aider --model huggingface/Qwen/Qwen2.5-Coder-32B-Instruct src/app.py

# Or split reasoning (Architect) and diff application (Editor):
aider --architect --model ollama/deepseek-r1:14b`,
    shortDescription:
      'Battle-tested terminal AI coding assistant famous for Tree-sitter repository mapping and automatic clean Git commits.',
    fullDescription:
      'Aider brings AI pair programming straight into your terminal and Git workflow. Using Tree-sitter AST parsing, Aider builds a concise "RepoMap" of classes, functions, and signatures across thousands of files so the LLM understands project architecture without blowing up context limits.\n\nEvery edit Aider applies is automatically written with a descriptive Git commit, making `/undo` instantaneous. It also runs test/lint suites automatically after edits to fix compiler or syntax failures on the spot.',
    architectureHighlights:
      'Tree-sitter PageRank-style repository symbol map, multiple edit-diff formats (`udiff`, `whole`, `search-replace`), Architect/Editor two-model split, and Git transaction safety.',
    features: [
      'Automatic Git commits on every change with instant `/undo` rollback',
      'Tree-sitter RepoMap gives LLMs accurate multi-file context cleanly',
      'Works with 100+ providers including Hugging Face (`huggingface/...`), Ollama, and vLLM',
      'Built-in `/test` and `/lint` auto-repair loop plus voice-to-code dictation',
    ],
    useCases: [
      'Refactoring multi-file repositories from SSH/tmux or local terminals',
      'Benchmarking open-weights coding models on real Git edits',
    ],
    pros: [
      'Cleanest Git-integrated workflow of any open-source coding CLI',
      'Token-efficient diff formats and RepoMap work well even with mid-sized models',
    ],
    limitations: [
      'Terminal-first UX (prefer Cline if you want an inline VS Code GUI panel)',
    ],
    faqs: [
      {
        q: 'How does Aider prevent an AI from messing up my codebase?',
        a: 'Aider checks Git status first and creates an automatic commit for each change, so running `/undo` immediately reverts the last AI edit.',
      },
    ],
  },
];
