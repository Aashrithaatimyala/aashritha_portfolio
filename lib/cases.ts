export type Metric = { num: string; countTo?: number; suffix?: string; unit: string };
export type FlowStep = { label: string; note: string };
export type Block =
  | { kind: "text"; label: string; paragraphs: string[] }
  | { kind: "list"; label: string; intro?: string; items: { strong?: string; text: string }[] }
  | { kind: "flow"; label: string; intro: string; steps: FlowStep[] };

export type CaseStudy = {
  slug: string;
  index: string; // "01"
  org: string;
  title: string;
  cardTitle: string;
  cardBlurb: string;
  cardMetric: Metric;
  cardStack: string;
  metrics: Metric[];
  blocks: Block[];
  stack: string;
  nextSlug: string;
};

export const cases: CaseStudy[] = [
  {
    slug: "genai-knowledge-platform",
    index: "01",
    org: "PNC Bank",
    title: "Teaching a bank's knowledge base to answer questions",
    cardTitle: "Teaching a bank's knowledge base to answer questions",
    cardBlurb:
      "A RAG platform over 12,000+ internal banking documents — grounded, citable answers inside strict security boundaries.",
    cardMetric: { num: "3,200", countTo: 3200, suffix: "+", unit: "Hours saved / yr" },
    cardStack: "PYTHON · LANGCHAIN · CLAUDE · PINECONE · AWS",
    metrics: [
      { num: "12,000", countTo: 12000, suffix: "+", unit: "Documents indexed" },
      { num: "3,200", countTo: 3200, suffix: "+", unit: "Eng. hours saved / yr" },
      { num: "RAG", unit: "Grounded & citable" },
    ],
    blocks: [
      {
        kind: "text",
        label: "Context",
        paragraphs: [
          "PNC's engineering organization runs on thousands of internal documents — runbooks, architecture decisions, compliance guides, API references. Finding the right answer meant knowing which document to open, or knowing who to ask. Institutional knowledge was there; access to it wasn't.",
        ],
      },
      {
        kind: "text",
        label: "The problem",
        paragraphs: [
          "Engineers were losing hours weekly to document hunting, and answers varied depending on who you asked. A public LLM was off the table: this is a bank, and internal documents can't leave the perimeter. The challenge wasn't \u201cbuild a chatbot\u201d — it was building trustworthy retrieval over sensitive material, inside strict security and compliance boundaries.",
        ],
      },
      {
        kind: "list",
        label: "Constraints that shaped the design",
        items: [
          { text: "No data leaves the controlled environment — every component runs within approved infrastructure." },
          { text: "Answers must be grounded and citable. A hallucinated compliance answer is worse than no answer." },
          { text: "It had to scale across teams without per-team engineering effort." },
        ],
      },
      {
        kind: "flow",
        label: "What I built",
        intro:
          "A Retrieval-Augmented Generation platform: documents are ingested and chunked, converted to vector embeddings, and indexed in Pinecone. At query time, semantic search retrieves the most relevant passages and passes them as grounded context to the LLM — so every answer traces back to real source documents.",
        steps: [
          { label: "INGEST", note: "Chunking by doc type" },
          { label: "EMBED", note: "Vector embeddings" },
          { label: "INDEX", note: "Pinecone" },
          { label: "RETRIEVE", note: "Semantic search" },
          { label: "GENERATE", note: "Claude via LangChain" },
          { label: "CITE", note: "Source-linked answers" },
        ],
      },
      {
        kind: "list",
        label: "Decisions I'd defend in a design review",
        items: [
          {
            strong: "RAG over fine-tuning:",
            text: "documents change weekly; retrieval stays current without retraining, and grounding gives citations for free.",
          },
          {
            strong: "Chunking tuned to document type:",
            text: "runbooks, policies, and API docs have different structures — one-size chunking degraded retrieval quality.",
          },
          {
            strong: "Evaluation before rollout:",
            text: "retrieval quality measured against a curated question set before any team relied on it.",
          },
        ],
      },
      {
        kind: "text",
        label: "Impact",
        paragraphs: [
          "Engineers now get sourced answers in seconds instead of searching for an hour. Measured across teams, the platform saves over 3,200 engineering hours annually — and became a foundation for further AI-assisted workflows, including contextual code assistance and document analysis across product teams.",
        ],
      },
    ],
    stack:
      "PYTHON · LANGCHAIN · ANTHROPIC CLAUDE · OPENAI · PINECONE · AWS BEDROCK · EKS · KUBERNETES",
    nextSlug: "payments-treasury-platform",
  },
  {
    slug: "payments-treasury-platform",
    index: "02",
    org: "PNC Bank",
    title: "Payments & treasury at bank scale",
    cardTitle: "Payments & treasury at bank scale",
    cardBlurb:
      "Event-driven, cloud-native platforms processing 22M+ financial transactions monthly — owned from system design to production.",
    cardMetric: { num: "22", countTo: 22, suffix: "M/mo", unit: "Transactions" },
    cardStack: "JAVA 21 · SPRING BOOT · KAFKA · POSTGRESQL · EKS",
    metrics: [
      { num: "22", countTo: 22, suffix: "M/mo", unit: "Transactions" },
      { num: "150", countTo: 150, suffix: "+", unit: "Microservices deployed" },
      { num: "E2E", unit: "Design to production" },
    ],
    blocks: [
      {
        kind: "text",
        label: "Context",
        paragraphs: [
          "Payments and treasury are where a bank's software meets its promises. Money has to move on time, every time, with a full audit trail — across onboarding, payment execution, and operational intelligence for enterprise clients.",
        ],
      },
      {
        kind: "text",
        label: "The problem",
        paragraphs: [
          "At 22 million transactions a month, nothing is an edge case — every rare failure mode happens daily. The platform had to absorb spikes, tolerate partial failures, and integrate AI inference services with core banking systems, all while keeping APIs low-latency and every state change traceable.",
        ],
      },
      {
        kind: "list",
        label: "Constraints that shaped the design",
        items: [
          { text: "Correctness over speed — a fast wrong answer about money is worse than a slow right one." },
          { text: "Regulated environment: auditability, secure APIs, and compliance reviews are part of the definition of done." },
          { text: "Zero tolerance for silent failure — every event needs an owner, a retry story, and observability." },
        ],
      },
      {
        kind: "flow",
        label: "What I built",
        intro:
          "Cloud-native, event-driven payment and treasury platforms in Java 21 and Spring Boot, with Kafka carrying transaction events between services, PostgreSQL and Redis behind low-latency APIs, and ReactJS/TypeScript operational front ends — deployed as containerized microservices on AWS EKS.",
        steps: [
          { label: "INITIATE", note: "Secure REST / GraphQL APIs" },
          { label: "VALIDATE", note: "Business rules & auth" },
          { label: "PUBLISH", note: "Kafka event streams" },
          { label: "PROCESS", note: "Distributed services" },
          { label: "PERSIST", note: "PostgreSQL + Redis" },
          { label: "OBSERVE", note: "CloudWatch & tracing" },
        ],
      },
      {
        kind: "list",
        label: "Decisions I'd defend in a design review",
        items: [
          {
            strong: "Event-driven over synchronous chains:",
            text: "Kafka decouples services so one slow consumer never stalls the pipeline, and replayable streams give recovery and audit for free.",
          },
          {
            strong: "Caching where it's safe, never where it lies:",
            text: "Redis accelerates read-heavy paths like status lookups, while money-moving writes stay strictly consistent in PostgreSQL.",
          },
          {
            strong: "Infrastructure as code end to end:",
            text: "Terraform, Jenkins, and GitHub Actions pipelines deploy 150+ containerized microservices repeatably across production environments.",
          },
        ],
      },
      {
        kind: "text",
        label: "Impact",
        paragraphs: [
          "The platforms process 22M+ financial transactions monthly with end-to-end ownership from system design through production deployment — and the same architecture now carries AI inference services into core banking flows for onboarding, payments, and operational intelligence.",
        ],
      },
    ],
    stack:
      "JAVA 21 · SPRING BOOT · REACTJS · TYPESCRIPT · KAFKA · POSTGRESQL · REDIS · AWS EKS · TERRAFORM",
    nextSlug: "ml-in-production",
  },
  {
    slug: "ml-in-production",
    index: "03",
    org: "PNC Bank / TCS",
    title: "ML that ships: fraud, risk, and the pipelines behind them",
    cardTitle: "ML that ships: fraud, risk, and the pipelines behind them",
    cardBlurb:
      "Lifecycle automation for 40+ production ML models — fraud detection, risk scoring, and predictive analytics on enterprise AI platforms.",
    cardMetric: { num: "40", countTo: 40, suffix: "+", unit: "Models in prod" },
    cardStack: "PYTORCH · TENSORFLOW · MLOPS · KUBERNETES",
    metrics: [
      { num: "40", countTo: 40, suffix: "+", unit: "Models in production" },
      { num: "15", countTo: 15, suffix: "+", unit: "Models operationalized at TCS" },
      { num: "24/7", unit: "Fraud & risk scoring" },
    ],
    blocks: [
      {
        kind: "text",
        label: "Context",
        paragraphs: [
          "A model in a notebook is a demo. A model scoring live transactions for fraud, around the clock, inside a bank's compliance perimeter — that's a system. My ML work has always been about the second thing: the pipelines, evaluation, and automation that keep models trustworthy after they ship.",
        ],
      },
      {
        kind: "text",
        label: "The problem",
        paragraphs: [
          "Fraud detection, customer risk scoring, and predictive analytics each depend on models that degrade as the world changes. With 40+ models in production, manual retraining and ad-hoc deployment don't scale — the lifecycle itself has to be engineered: reproducible training, systematic evaluation, automated promotion, and monitoring that catches drift before customers do.",
        ],
      },
      {
        kind: "flow",
        label: "What I built",
        intro:
          "Production ML pipelines in Python with PyTorch and TensorFlow, wrapped in MLOps automation across the full lifecycle — from data preprocessing and feature engineering through training, validation, deployment, and monitoring on enterprise AI platforms.",
        steps: [
          { label: "PREPROCESS", note: "Data & feature pipelines" },
          { label: "TRAIN", note: "PyTorch / TensorFlow" },
          { label: "EVALUATE", note: "Model eval frameworks" },
          { label: "DEPLOY", note: "Automated promotion" },
          { label: "SERVE", note: "Kubernetes inference" },
          { label: "MONITOR", note: "Drift & performance" },
        ],
      },
      {
        kind: "list",
        label: "Decisions I'd defend in a design review",
        items: [
          {
            strong: "Evaluation frameworks before automation:",
            text: "a pipeline that auto-deploys unvalidated models is a liability — promotion gates on measured quality, not green builds.",
          },
          {
            strong: "The same rigor as backend engineering:",
            text: "versioned pipelines, CI/CD, and containerized serving treat models as software, not artifacts — the discipline I first built operationalizing 15+ models at TCS.",
          },
          {
            strong: "Pipelines shaped by the data:",
            text: "structured transaction data and unstructured documents need different preprocessing and feature paths; forcing one pattern degrades both.",
          },
        ],
      },
      {
        kind: "text",
        label: "Impact",
        paragraphs: [
          "40+ production models now run with automated lifecycle management, supporting fraud detection, customer risk scoring, and predictive analytics across enterprise AI platforms — with earlier foundations spanning document classification and customer segmentation at TCS, and merchant analytics over 50M+ historical transactions at Paytm.",
        ],
      },
    ],
    stack:
      "PYTHON · PYTORCH · TENSORFLOW · SCIKIT-LEARN · MLOPS · MODEL EVALUATION · KUBERNETES · CI/CD",
    nextSlug: "genai-knowledge-platform",
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
