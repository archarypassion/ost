export const RAG_VECTORS_TOOLS = [
  {
    id: 'llama-index',
    slug: 'llama-index',
    name: 'LlamaIndex',
    tagline: 'Data framework and document indexing engine built specifically for production RAG and knowledge agents.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'LlamaIndex (run-llama)',
    releaseYear: 2022,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'TypeScript', 'LlamaIndex Workflows', 'LlamaHub', 'HuggingFaceEmbedding', 'Qdrant/PGVector'],
    deployment: ['Python Library', 'TypeScript Library'],
    replaces: 'Closed Managed RAG Pipelines (OpenAI Assistants File Search)',
    website: 'https://www.llamaindex.ai',
    githubRepo: 'https://github.com/run-llama/llama_index',
    docsUrl: 'https://docs.llamaindex.ai',
    huggingfaceUrl: 'https://docs.llamaindex.ai/en/stable/examples/embeddings/huggingface/',
    huggingfaceIntegration:
      'Ships `llama-index-llms-huggingface` and `llama-index-embeddings-huggingface` packages so local Hugging Face BGE/E5 embeddings, rerankers, and Transformers/TGI LLMs drop straight into RAG pipelines.',
    supportedFormats: ['VectorStoreIndex', 'KnowledgeGraphIndex', 'Hybrid BM25+Vector', 'Workflows', 'LlamaHub Connectors'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '1 GB+ RAM (higher when running local BGE embeddings/rerankers)',
      vram: 'Optional (speeds up local Hugging Face embeddings & rerankers)',
      gpuSupport: 'Via local Hugging Face / Ollama / vLLM backends',
      difficulty: 'Intermediate',
    },
    installCommand: 'pip install llama-index llama-index-embeddings-huggingface',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install llama-index && python3"',
    codeExample: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader
from llama_index.embeddings.huggingface import HuggingFaceEmbedding

embed_model = HuggingFaceEmbedding(model_name="BAAI/bge-small-en-v1.5")
docs = SimpleDirectoryReader("./data").load_data()
index = VectorStoreIndex.from_documents(docs, embed_model=embed_model)`,
    shortDescription:
      'Deep retrieval-first Python & TypeScript toolkit offering advanced chunking, hybrid retrieval, reranking, and event-driven Workflows.',
    fullDescription:
      'LlamaIndex focuses squarely on getting the right enterprise context out of messy private data and into LLMs accurately. Beyond naive top-k vector similarity, it provides hierarchical node parsing, parent-child retrieval, sentence-window context expansion, metadata filtering, hybrid dense+sparse search, and cross-encoder reranking.\n\nCombined with LlamaHub’s huge catalog of connectors (Notion, Slack, S3, SQL, PDFs) and event-driven Workflows, it remains a pillar for open-source production RAG.',
    architectureHighlights:
      'Node-and-Index retrieval abstractions decoupling ingestion transforms from vector/graph storage and composable query engines, paired with async event-driven Workflows.',
    features: [
      'Official `HuggingFaceEmbedding` & `HuggingFaceLLM` RAG integrations',
      'Advanced retrieval strategies: Sentence Window, Auto-Merging, Sub-Question, and Rerankers',
      'Rich connector ecosystem via LlamaHub (databases, SaaS apps, cloud buckets)',
      'Async event-driven `Workflows` for agentic RAG orchestration',
    ],
    useCases: [
      'Building high-accuracy technical documentation and legal/financial RAG engines',
      'Combining SQL database querying with unstructured PDF retrieval in one router',
    ],
    pros: [
      'Best-in-class retrieval strategies beyond basic cosine top-k chunks',
      'MIT licensed with huge vector DB and Hugging Face embedding support',
    ],
    limitations: [
      'Modular `llama-index-*` split packages require installing specific connector extras',
    ],
    faqs: [
      {
        q: 'Which Hugging Face embedding models work best with LlamaIndex?',
        a: 'Popular open choices include `BAAI/bge-small-en-v1.5`, `BAAI/bge-m3`, and `nomic-ai/nomic-embed-text-v1.5` via `HuggingFaceEmbedding`.',
      },
    ],
  },
  {
    id: 'ragflow',
    slug: 'ragflow',
    name: 'RAGFlow',
    tagline: 'Open-source RAG engine built on deep document understanding with visual chunk inspection and grounded citations.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'InfiniFlow',
    releaseYear: 2024,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / TypeScript',
    techStack: ['Python', 'React', 'Elasticsearch/Infinity', 'DeepDoc OCR', 'MySQL', 'Redis', 'MinIO'],
    deployment: ['Docker Compose'],
    replaces: 'Enterprise Managed RAG & Document QA Platforms',
    website: 'https://ragflow.io',
    githubRepo: 'https://github.com/infiniflow/ragflow',
    docsUrl: 'https://ragflow.io/docs/dev/',
    huggingfaceUrl: 'https://ragflow.io/docs/dev/models_configuration',
    huggingfaceIntegration:
      'Supports Hugging Face Hub APIs, local Hugging Face embedding/reranker models (`BAAI/bge-*`), and self-hosted Ollama/vLLM/TGI inference endpoints.',
    supportedFormats: ['PDF (Layout + Table OCR)', 'DOCX', 'XLSX', 'PPTX', 'Images', 'Markdown'],
    hardwareRequirements: {
      cpu: '4+ CPU cores',
      ram: '16 GB+ RAM recommended for full Docker Compose stack + DeepDoc models',
      vram: 'Optional (8 GB+ GPU accelerates DeepDoc OCR/layout parsing significantly)',
      gpuSupport: 'CPU or NVIDIA CUDA',
      difficulty: 'Intermediate',
    },
    installCommand: 'git clone https://github.com/infiniflow/ragflow.git && cd ragflow/docker && docker compose up -d',
    dockerCommand: 'docker compose -f docker/docker-compose.yml up -d',
    codeExample: `# Query a RAGFlow Knowledge Base Assistant via REST API:
curl -X POST http://localhost:9380/api/v1/chats/{chat_id}/completions \\
  -H "Authorization: Bearer YOUR_RAGFLOW_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"question":"Summarize Q3 compliance clauses with page citations.","stream":false}'`,
    shortDescription:
      'Turnkey Docker RAG platform featuring DeepDoc layout/table parsing, inspectable chunk bounding boxes, and verifiable inline citations.',
    fullDescription:
      'Most naive RAG tools shred multi-column PDFs and complex spreadsheets into broken text fragments, producing confident hallucinations. RAGFlow attacks the root problem with **DeepDoc**—computer-vision layout recognition, table structure extraction, and OCR built directly into an intuitive web studio.\n\nUsers inspect exact bounding boxes on uploaded PDFs to verify how tables and sections were chunked before deploying chatbots with clickable, highlighted source citations.',
    architectureHighlights:
      'Vision-based `DeepDoc` layout/OCR/table parser feeding hybrid full-text + vector retrieval (Elasticsearch or InfiniFlow Infinity) with grounded citation tracing.',
    features: [
      'DeepDoc visual layout analysis preserves complex tables, headers, and scanned PDFs',
      'Template-driven chunking presets for manuals, Q&A sheets, laws, papers, and tables',
      'Interactive chunk visualization with clickable bounding-box citations in chat answers',
      'Supports Ollama, vLLM, Hugging Face, OpenAI, and local BGE embeddings/rerankers',
    ],
    useCases: [
      'Enterprise compliance, engineering manual, and financial-table Q&A requiring strict page citations',
      'Teams wanting an out-of-the-box RAG web portal without writing chunking pipelines',
    ],
    pros: [
      'Dramatically higher accuracy on complex PDF tables and multi-column docs than naive splitters',
      'Permissive Apache-2.0 license',
    ],
    limitations: [
      'Heavier Docker Compose footprint (16 GB RAM recommended for DeepDoc + search engine)',
    ],
    faqs: [
      {
        q: 'Why does RAGFlow care so much about DeepDoc layout parsing?',
        a: 'Because poor chunking breaks tables and splits paragraphs mid-sentence—DeepDoc visually detects tables, headers, and reading order before embedding.',
      },
    ],
  },
  {
    id: 'docling',
    slug: 'docling',
    name: 'Docling',
    tagline: 'IBM-backed MIT open-source library converting complex PDFs, DOCX, PPTX, and scans into clean LLM-ready Markdown and JSON.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'Docling Project (LF AI & Data / IBM Research)',
    releaseYear: 2024,
    license: 'MIT',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'PyTorch', 'DocLayNet', 'TableFormer', 'Hugging Face Hub', 'OCR'],
    deployment: ['Python Library', 'CLI (`docling`)', 'MCP / Serve API'],
    replaces: 'Unstructured Enterprise, Paid Cloud PDF Extraction APIs',
    website: 'https://docling-project.github.io/docling/',
    githubRepo: 'https://github.com/docling-project/docling',
    docsUrl: 'https://docling-project.github.io/docling/',
    huggingfaceUrl: 'https://huggingface.co/ds4sd',
    huggingfaceIntegration:
      'Hosted and distributed via Hugging Face Hub (`ds4sd/docling-models` / `Granite-Docling` VLMs), automatically fetching layout and TableFormer weights locally on first run.',
    supportedFormats: ['PDF', 'DOCX', 'PPTX', 'XLSX', 'HTML', 'Images', 'Audio', 'Markdown/JSON/DocTags exports'],
    hardwareRequirements: {
      cpu: 'Modern x86_64 or Apple Silicon CPU',
      ram: '4–8 GB+ RAM',
      vram: 'Optional (runs cleanly on CPU/MPS; CUDA GPU speeds up large PDF batches)',
      gpuSupport: 'CPU, Apple MPS, NVIDIA CUDA',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install docling',
    dockerCommand: 'docker run --rm -it python:3.11-slim bash -c "pip install docling && docling --help"',
    codeExample: `from docling.document_converter import DocumentConverter

converter = DocumentConverter()
result = converter.convert("https://arxiv.org/pdf/2408.09869")
print(result.document.export_to_markdown()[:600])`,
    shortDescription:
      'Best-in-class MIT Python document parser using vision-layout and TableFormer models to convert messy PDFs into clean Markdown/JSON.',
    fullDescription:
      'Originated by IBM Research and now hosted under the Linux Foundation AI & Data umbrella, Docling has rapidly become the open-source gold standard for document ingestion in RAG pipelines. Unlike simple text scrapers (`pypdf`) that scramble multi-column academic papers or lose table rows, Docling runs dedicated vision layout analysis (`DocLayNet`) and table structure recovery (`TableFormer`) locally.\n\nIt exports unified `DoclingDocument` trees straight to clean Markdown, structured JSON, or chunked RAG documents for LlamaIndex, LangChain, and Haystack—using open weights fetched cleanly from Hugging Face Hub.',
    architectureHighlights:
      'Unified `DoclingDocument` intermediate representation powered by local Hugging Face layout-detection and `TableFormer` models plus pluggable OCR engines.',
    features: [
      'Accurate reading order across multi-column PDFs, nested tables, formulas, and code blocks',
      'Unified conversion across PDF, DOCX, PPTX, XLSX, HTML, and scanned images',
      'Native Hugging Face model integration (`DocLayNet`, `TableFormer`, `Granite-Docling`)',
      'First-class integrations with LangChain, LlamaIndex, CrewAI, and Haystack',
      'Runs 100% locally offline with MIT licensing',
    ],
    useCases: [
      'Pre-processing thousands of PDF reports, invoices, and manuals before vector embedding',
      'Replacing expensive commercial PDF-to-Markdown APIs in private pipelines',
    ],
    pros: [
      'Dramatically cleaner table & multi-column extraction than legacy Python PDF libraries',
      'Permissive MIT license and tiny 3-line Python API',
    ],
    limitations: [
      'First execution downloads layout/table model weights (~1 GB) from Hugging Face Hub',
    ],
    faqs: [
      {
        q: 'Does Docling send my confidential PDFs to an external API?',
        a: 'No. Once the open model weights are downloaded from Hugging Face, all PDF parsing and table extraction run 100% locally.',
      },
    ],
  },
  {
    id: 'crawl4ai',
    slug: 'crawl4ai',
    name: 'Crawl4AI',
    tagline: 'Open-source LLM-friendly async web crawler turning dynamic JavaScript websites into clean Markdown and JSON.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'unclecode & contributors',
    releaseYear: 2024,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python',
    techStack: ['Python', 'Playwright', 'AsyncIO', 'BM25 Markdown Pruning', 'CSS/LLM Extraction', 'Docker API'],
    deployment: ['Python Package', 'CLI (`crwl`)', 'Docker Server'],
    replaces: 'Paid Web-to-Markdown Scraping SaaS APIs',
    website: 'https://docs.crawl4ai.com',
    githubRepo: 'https://github.com/unclecode/crawl4ai',
    docsUrl: 'https://docs.crawl4ai.com',
    huggingfaceUrl: 'https://docs.crawl4ai.com/extraction/llm-strategies/',
    huggingfaceIntegration:
      'Supports extracting structured JSON from pages using LiteLLM/Ollama/Hugging Face open-weights models as well as generating clean BM25-filtered Markdown for local RAG.',
    supportedFormats: ['Clean Markdown', 'Fit Markdown (pruned)', 'Structured JSON', 'Screenshots/PDFs'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '1 GB–4 GB+ RAM (headless Chromium browser instances)',
      vram: 'None (unless calling local LLM extraction)',
      gpuSupport: 'CPU browser crawling',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install -U crawl4ai && crawl4ai-setup',
    dockerCommand: 'docker run -d -p 11235:11235 --shm-size=1g unclecode/crawl4ai:latest',
    codeExample: `import asyncio
from crawl4ai import AsyncWebCrawler

async def main():
    async with AsyncWebCrawler() as crawler:
        res = await crawler.arun(url="https://huggingface.co/docs/smolagents/index")
        print(res.markdown[:500])

asyncio.run(main())`,
    shortDescription:
      'Fast, Playwright-powered web scraper engineered specifically for AI agents and RAG — producing noise-free Markdown and structured JSON.',
    fullDescription:
      'Standard web scrapers choke on modern React/Next.js SPAs or dump megabytes of navigation bars and footer boilerplate into LLM context windows. Crawl4AI solves both by orchestrating headless Playwright browsers asynchronously, rendering dynamic JavaScript, stripping boilerplate with heuristic/BM25 pruning (`fit_markdown`), and outputting crisp LLM-ready Markdown.\n\nIt also ships a Dockerized REST/MCP service and schema-driven CSS or LLM extraction strategies so RAG pipelines and agents stay self-hosted and free of per-page SaaS scraping fees.',
    architectureHighlights:
      'Async Playwright browser pool + DOM-to-Markdown transformer + BM25/pruning content filters + pluggable CSS/XPath/LLM structured extraction.',
    features: [
      'Renders dynamic JavaScript/SPA pages and lazy-loaded content cleanly via Playwright',
      'Produces pruned `fit_markdown` stripping navbars, cookie banners, and ads for RAG',
      'Supports fast multi-URL async crawling, sitemaps, and deep-crawl BFS/DFS strategies',
      'Optional zero-LLM CSS/XPath schema extraction alongside LLM JSON extraction',
    ],
    useCases: [
      'Building self-hosted web research tools for smolagents, LangGraph, and CrewAI',
      'Indexing documentation portals directly into Qdrant, Chroma, or RAGFlow',
    ],
    pros: [
      'Eliminates costly per-page SaaS web-scraping bills with Apache-2.0 freedom',
      'Fast, async Python design plus ready-to-run Docker microservice',
    ],
    limitations: [
      'Always respect target site robots rules and terms; aggressive anti-bot gates may still block headless browsers',
    ],
    faqs: [
      {
        q: 'Can Crawl4AI extract structured JSON using local LLMs?',
        a: 'Yes, configure `LLMExtractionStrategy` with Ollama, vLLM, or Hugging Face endpoints via LiteLLM—or use zero-cost CSS schema extraction.',
      },
    ],
  },
  {
    id: 'qdrant',
    slug: 'qdrant',
    name: 'Qdrant',
    tagline: 'High-performance Rust vector search engine with rich JSON payload filtering, sparse hybrid search, and quantization.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'Qdrant',
    releaseYear: 2021,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Rust',
    techStack: ['Rust', 'HNSW', 'SIMD', 'gRPC / REST', 'Sparse Vectors', 'Binary Quantization'],
    deployment: ['Docker', 'Kubernetes', 'Python/In-Memory Embedded', 'Qdrant Cloud'],
    replaces: 'Pinecone / Closed Managed Vector Stores',
    website: 'https://qdrant.tech',
    githubRepo: 'https://github.com/qdrant/qdrant',
    docsUrl: 'https://qdrant.tech/documentation/',
    huggingfaceUrl: 'https://huggingface.co/Qdrant',
    huggingfaceIntegration:
      'Maintains `FastEmbed` and official `huggingface.co/Qdrant` ONNX embedding/sparse/reranker models (`BM25`, `SPLADE`, `BGE`, `ColBERT`) for fast zero-PyTorch retrieval.',
    supportedFormats: ['Dense Vectors', 'Sparse Vectors (BM25/SPLADE)', 'Multi-vectors (ColBERT)', 'Binary/Scalar Quantization'],
    hardwareRequirements: {
      cpu: 'Any x86_64 or ARM64 CPU (AVX2/NEON SIMD accelerated)',
      ram: '1 GB–64 GB+ RAM (on-disk mmap & binary quantization slash RAM up to 32x)',
      vram: 'None',
      gpuSupport: 'Optional GPU indexing support for huge batches',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'pip install qdrant-client',
    dockerCommand: 'docker run -p 6333:6333 -p 6334:6334 -v $(pwd)/qdrant_storage:/qdrant/storage qdrant/qdrant',
    codeExample: `from qdrant_client import QdrantClient, models

client = QdrantClient(":memory:") # Or QdrantClient(url="http://localhost:6333")
client.create_collection("docs", vectors_config=models.VectorParams(size=384, distance=models.Distance.COSINE))`,
    shortDescription:
      'Blazing-fast Rust vector database built for production RAG — combining filtered HNSW, dense+sparse hybrid search, and low-RAM quantization.',
    fullDescription:
      'Written in Rust for predictable latency and safe concurrency, Qdrant goes far beyond simple approximate nearest-neighbor lookup. Its custom HNSW implementation supports "filterable HNSW", ensuring queries combining semantic similarity with strict JSON metadata filters (tenant ID, date ranges, ACL permissions) remain fast and accurate.\n\nQdrant natively supports multi-vector representations (like ColBERT late interaction), sparse BM25/SPLADE keyword vectors for hybrid search, and scalar/binary quantization to keep billion-vector indexes affordable in RAM.',
    architectureHighlights:
      'Rust storage engine featuring filter-aware HNSW graph indexing, SIMD distance kernels, mmap disk storage, gRPC/HTTP APIs, and Raft-backed distributed sharding.',
    features: [
      'True dense + sparse + ColBERT multi-vector hybrid search inside one collection',
      'Filterable HNSW preserves recall even under strict multi-tenant metadata filters',
      'Binary, scalar (INT8), and product quantization reduce RAM footprint up to 32x',
      'Zero-setup local embedded mode (`QdrantClient(":memory:")`) or distributed cluster mode',
      'Pairs with Qdrant’s `FastEmbed` library hosting lightweight ONNX models on Hugging Face',
    ],
    useCases: [
      'Multi-tenant SaaS RAG platforms requiring fast per-user metadata ACL filtering',
      'Hybrid semantic + keyword retrieval combining BGE dense vectors and SPLADE/BM25 sparse vectors',
    ],
    pros: [
      'Exceptional Rust latency, memory efficiency, and filtering accuracy',
      'Permissive Apache-2.0 license with dead-simple single-container deployment',
    ],
    limitations: [
      'Requires configuring distributed shards manually when outgrowing single-node capacity',
    ],
    faqs: [
      {
        q: 'Can Qdrant run without a separate server during development?',
        a: 'Yes! `QdrantClient(":memory:")` or `QdrantClient(path="./local_qdrant")` runs directly inside Python for instant prototyping.',
      },
    ],
  },
  {
    id: 'chroma',
    slug: 'chroma',
    name: 'Chroma',
    tagline: 'Developer-friendly open-source AI embedding database built for fast RAG prototyping and local apps.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'Chroma',
    releaseYear: 2023,
    license: 'Apache-2.0',
    licenseType: 'Permissive',
    primaryLanguage: 'Python / Rust',
    techStack: ['Python', 'Rust', 'SQLite/DuckDB', 'HNSW', 'ONNX MiniLM', 'Hugging Face Embeddings'],
    deployment: ['Python/JS Embedded', 'CLI (`chroma run`)', 'Docker'],
    replaces: 'Complex Managed Vector Database Boilerplate',
    website: 'https://www.trychroma.com',
    githubRepo: 'https://github.com/chroma-core/chroma',
    docsUrl: 'https://docs.trychroma.com',
    huggingfaceUrl: 'https://docs.trychroma.com/integrations/embedding-models/hugging-face',
    huggingfaceIntegration:
      'Ships built-in `HuggingFaceEmbeddingFunction` and `SentenceTransformerEmbeddingFunction`, plus defaults out of the box to local ONNX `all-MiniLM-L6-v2` embeddings.',
    supportedFormats: ['Collections', 'Dense Embeddings', 'Where metadata filters', 'Full-text `where_document`'],
    hardwareRequirements: {
      cpu: 'Any CPU',
      ram: '512 MB–4 GB+ RAM',
      vram: 'None',
      gpuSupport: 'Optional for custom local embedding models',
      difficulty: 'Beginner',
    },
    installCommand: 'pip install chromadb',
    dockerCommand: 'docker run -p 8000:8000 chromadb/chroma',
    codeExample: `import chromadb

client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_or_create_collection("ai_tools")
collection.add(documents=["Safetensors loads weights safely."], ids=["doc1"])
print(collection.query(query_texts=["safe model weights"], n_results=1))`,
    shortDescription:
      'The simplest 4-line open-source embedding database for Python & JS, automatically handling local embeddings and persistence.',
    fullDescription:
      'Chroma earned massive popularity by stripping vector database friction down to four lines of Python. Instead of provisioning clusters or manually calling embedding APIs before inserting documents, Chroma handles default local ONNX embedding (`all-MiniLM-L6-v2`), HNSW indexing, metadata filtering, and disk persistence automatically.\n\nWith its Rust-rewritten distributed/segment core, Chroma serves local scripts, Open WebUI instances, and lightweight production RAG microservices cleanly under an Apache-2.0 license.',
    architectureHighlights:
      'Embedded or client-server vector engine pairing SQLite metadata/WAL storage with Rust-backed HNSW vector segments and pluggable embedding functions.',
    features: [
      'Batteries-included local persistence (`PersistentClient`) in four lines of Python or JS',
      'Built-in Hugging Face & SentenceTransformers embedding adapters',
      'Combined vector similarity + metadata (`where`) + substring (`where_document`) filters',
      'Used as default built-in RAG vector backend in many local AI workspaces',
    ],
    useCases: [
      'Spinning up local RAG prototypes, desktop knowledge tools, and hackathons in minutes',
      'Small-to-medium internal document search services without managing separate DB infra',
    ],
    pros: [
      'Lowest developer friction in the vector database category',
      'Apache-2.0 open source and embeds straight into Python apps',
    ],
    limitations: [
      'Very large billion-vector multi-tenant distributed workloads often favor Qdrant or Milvus',
    ],
    faqs: [
      {
        q: 'Do I need an OpenAI API key to use Chroma?',
        a: 'No. Chroma defaults to a local ONNX Hugging Face SentenceTransformers model (`all-MiniLM-L6-v2`) completely offline.',
      },
    ],
  },
  {
    id: 'pgvector',
    slug: 'pgvector',
    name: 'pgvector',
    tagline: 'Open-source vector similarity search extension inside PostgreSQL with HNSW, IVFFlat, and full ACID SQL.',
    sector: 'RAG, Document AI & Vector DBs',
    sectorSlug: 'rag-vectors',
    maintainer: 'Andrew Kane (pgvector)',
    releaseYear: 2021,
    license: 'PostgreSQL',
    licenseType: 'Permissive',
    primaryLanguage: 'C',
    techStack: ['C', 'PostgreSQL', 'HNSW', 'IVFFlat', 'halfvec', 'bit quantization', 'ACID SQL'],
    deployment: ['PostgreSQL Extension', 'Docker (`pgvector/pgvector`)', 'Supabase / RDS / Neon'],
    replaces: 'Separate Standalone Vector Databases',
    website: 'https://github.com/pgvector/pgvector',
    githubRepo: 'https://github.com/pgvector/pgvector',
    docsUrl: 'https://github.com/pgvector/pgvector#readme',
    huggingfaceUrl: 'https://huggingface.co/blog/matryoshka',
    huggingfaceIntegration:
      'Ideal companion for Hugging Face `halfvec`, binary, and Matryoshka embeddings (like `nomic-embed-text` or `bge-m3`), letting PostgreSQL store and index them right alongside relational rows.',
    supportedFormats: ['vector (FP32)', 'halfvec (FP16)', 'bit (Binary)', 'sparsevec', 'L2/Cosine/Inner Product/Hamming'],
    hardwareRequirements: {
      cpu: 'Any PostgreSQL host',
      ram: 'Shared PostgreSQL `maintenance_work_mem` / `shared_buffers` tuned to HNSW index size',
      vram: 'None',
      gpuSupport: 'CPU PostgreSQL C extension',
      difficulty: 'Beginner to Intermediate',
    },
    installCommand: 'docker pull pgvector/pgvector:pg17',
    dockerCommand: 'docker run -d -e POSTGRES_PASSWORD=postgres -p 5432:5432 pgvector/pgvector:pg17',
    codeExample: `CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE documents (id bigserial PRIMARY KEY, content text, embedding halfvec(768));
CREATE INDEX ON documents USING hnsw (embedding halfvec_cosine_ops);
SELECT content FROM documents ORDER BY embedding <=> '[0.1, 0.2, ...]' LIMIT 5;`,
    shortDescription:
      'Store AI embeddings inside PostgreSQL itself — enabling exact ACID joins, full-text search, and HNSW vector indexing in one database.',
    fullDescription:
      'Adding a separate standalone vector database introduces dual-write sync bugs, extra backup pipelines, and network hops when joining embeddings with user permissions or relational metadata. `pgvector` solves that cleanly by turning PostgreSQL itself into a fast vector database.\n\nSupporting `vector`, compact 16-bit `halfvec`, binary `bit` vectors, `sparsevec`, and HNSW approximate indexing with full ACID transactions, `pgvector` lets teams combine SQL relational filters, PostgreSQL `tsvector` full-text search, and AI semantic search in a single query.',
    architectureHighlights:
      'Native C PostgreSQL index access method implementing HNSW and IVFFlat graphs inside PostgreSQL shared buffers, WAL logging, and transactional MVCC.',
    features: [
      'Exact relational SQL JOINs, Row-Level Security, and ACID guarantees with vectors',
      'Fast HNSW and IVFFlat indexes supporting L2, inner product, cosine, L1, and Hamming distances',
      '`halfvec` (FP16) and binary quantization cut storage and index memory by 2x–32x',
      'Hybrid SQL `tsvector` BM25-style keyword search + vector RRF in one database',
      'Pre-installed on almost every managed Postgres host (Supabase, RDS, Cloud SQL, Neon)',
    ],
    useCases: [
      'Production SaaS apps already running PostgreSQL that want RAG without extra databases',
      'Strict permission-aware search using PostgreSQL Row-Level Security (RLS)',
    ],
    pros: [
      'Zero sync bugs between relational data and vector embeddings',
      'Battle-tested PostgreSQL backups, replication, and ecosystem tools',
    ],
    limitations: [
      'At extreme scale (hundreds of millions of high-dim vectors), dedicated engines like Qdrant or Milvus scale horizontally more easily',
    ],
    faqs: [
      {
        q: 'Is pgvector fast enough for production RAG?',
        a: 'Yes! With HNSW indexes and `halfvec` (FP16) or `bit` quantization, pgvector easily delivers single-digit-millisecond vector search for millions of chunks inside PostgreSQL.',
      },
    ],
  },
];
