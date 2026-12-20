export type LearningDepth = "L1" | "L2" | "L3";
export const learningDepthLabels = {
  L1: "Understand",
  L2: "Implement",
  L3: "Project Application",
} as const;
type TopicPlan = {
  id: string;
  title: string;
  depth: LearningDepth;
  lessonIds: string[];
  resource: string;
};
type Stage = {
  id: string;
  title: string;
  purpose: string;
  categories: { title: string; topics: TopicPlan[] }[];
};

// Explicit lesson IDs keep a published objective attached to its saved evidence.
// Anything outside this sequence is available through historical links only.
export const learningStages: Stage[] = [
  {
    id: "python",
    title: "Python Programming Foundations",
    purpose:
      "Write small programs that read input, transform data and handle errors.",
    categories: [
      {
        title: "Getting started",
        topics: [
          {
            id: "1.1",
            title: "Install Python and run your first program",
            depth: "L2",
            lessonIds: ["1.1.1", "1.1-exercise"],
            resource: "python",
          },
          {
            id: "v2-py-interpreter",
            title: "How Python runs a program",
            depth: "L1",
            lessonIds: ["1.1.2"],
            resource: "python",
          },
          {
            id: "v2-py-values",
            title: "Variables and data types",
            depth: "L2",
            lessonIds: ["1.1.4", "1.1.5", "1.1.6", "1.1.8"],
            resource: "python",
          },
          {
            id: "v2-py-io",
            title: "Input, output and type conversion",
            depth: "L2",
            lessonIds: ["1.1.11", "1.1.10", "1.1.12"],
            resource: "python",
          },
        ],
      },
      {
        title: "Control flow and collections",
        topics: [
          {
            id: "v2-py-operators",
            title: "Operators and expressions",
            depth: "L2",
            lessonIds: ["1.1.9"],
            resource: "python",
          },
          {
            id: "v2-py-branches",
            title: "Conditions",
            depth: "L2",
            lessonIds: ["1.1.14"],
            resource: "python",
          },
          {
            id: "v2-py-loops",
            title: "Loops",
            depth: "L2",
            lessonIds: ["1.1.15", "1.1.16", "1.1.18"],
            resource: "python",
          },
          {
            id: "v2-py-strings",
            title: "Strings",
            depth: "L2",
            lessonIds: ["1.1.7", "1.1.19"],
            resource: "python",
          },
          {
            id: "v2-py-lists",
            title: "Lists",
            depth: "L2",
            lessonIds: ["1.1.20"],
            resource: "python",
          },
          {
            id: "v2-py-tuples-sets",
            title: "Tuples and sets",
            depth: "L2",
            lessonIds: ["1.1.21", "1.1.22"],
            resource: "python",
          },
          {
            id: "v2-py-dicts",
            title: "Dictionaries",
            depth: "L2",
            lessonIds: ["1.1.23", "v2-py-dicts-exercise"],
            resource: "python",
          },
        ],
      },
      {
        title: "Reusable programs",
        topics: [
          {
            id: "1.2",
            title: "Functions and return values",
            depth: "L2",
            lessonIds: ["1.2.1", "1.2.2", "1.2.5"],
            resource: "python",
          },
          {
            id: "v2-py-parameters",
            title: "Arguments and scope",
            depth: "L2",
            lessonIds: ["1.2.3", "1.2.4", "1.2.12"],
            resource: "python",
          },
          {
            id: "v2-py-imports",
            title: "Modules and packages",
            depth: "L2",
            lessonIds: ["1.2.15", "1.2.16", "1.2.17"],
            resource: "python",
          },
          {
            id: "v2-py-files",
            title: "Reading and writing files",
            depth: "L2",
            lessonIds: ["1.4.3", "v2-py-files-exercise"],
            resource: "python",
          },
          {
            id: "1.4",
            title: "Handling exceptions",
            depth: "L2",
            lessonIds: ["1.4.1", "1.4-exercise"],
            resource: "python",
          },
          {
            id: "v2-py-classes",
            title: "Object-oriented programming",
            depth: "L2",
            lessonIds: ["1.3.2", "1.3.3", "1.3.4", "1.3.5", "1.3.6", "1.3.7"],
            resource: "python",
          },
          {
            id: "v2-py-comprehensions",
            title: "List comprehensions",
            depth: "L2",
            lessonIds: ["1.4.6"],
            resource: "python",
          },
          {
            id: "v2-py-iteration",
            title: "Iterators and generators",
            depth: "L2",
            lessonIds: ["1.4.9", "1.4.10"],
            resource: "python",
          },
          {
            id: "v2-py-venv",
            title: "Virtual environments and pip",
            depth: "L2",
            lessonIds: ["1.4.18", "1.4.20", "v2-py-venv-exercise"],
            resource: "python",
          },
        ],
      },
    ],
  },
  {
    id: "foundation",
    title: "Computer Science and Developer Foundations",
    purpose:
      "Track your work, use the terminal and understand how programs communicate.",
    categories: [
      {
        title: "Git and GitHub",
        topics: [
          {
            id: "0.5",
            title: "Version control with Git",
            depth: "L2",
            lessonIds: ["0.5.1", "0.5.2", "0.5.3", "0.5.5", "0.5.11"],
            resource: "git",
          },
          {
            id: "v2-git-branches",
            title: "Commits, branches and merges",
            depth: "L2",
            lessonIds: ["0.5.6", "0.5.7", "0.5.8", "0.5.9"],
            resource: "git",
          },
          {
            id: "v2-code-review",
            title: "GitHub and pull requests",
            depth: "L2",
            lessonIds: ["0.5.10", "0.5.13"],
            resource: "git",
          },
        ],
      },
      {
        title: "Linux and Bash",
        topics: [
          {
            id: "v2-linux",
            title: "The Linux filesystem",
            depth: "L1",
            lessonIds: ["v2-linux-exercise"],
            resource: "linux",
          },
          {
            id: "0.4",
            title: "Terminal navigation and file commands",
            depth: "L2",
            lessonIds: ["0.4.1", "0.4.3", "0.4.4", "0.4-exercise"],
            resource: "linux",
          },
          {
            id: "1.6-bash",
            title: "Essential Bash commands",
            depth: "L2",
            lessonIds: ["0.4.10", "0.4.14", "1.6-bash.7"],
            resource: "linux",
          },
        ],
      },
      {
        title: "Practical algorithms",
        topics: [
          {
            id: "v2-dsa-hashing",
            title: "Hash maps and sets for fast lookup",
            depth: "L2",
            lessonIds: ["2.8.10", "2.8.11"],
            resource: "algorithms",
          },
          {
            id: "v2-dsa-queues",
            title: "Stacks and queues",
            depth: "L2",
            lessonIds: ["2.8.8", "2.8.9"],
            resource: "algorithms",
          },
          {
            id: "v2-dsa-search",
            title: "Linear and binary search",
            depth: "L2",
            lessonIds: ["2.8.12", "2.8.13"],
            resource: "algorithms",
          },
          {
            id: "v2-dsa-sort",
            title: "Sorting records",
            depth: "L2",
            lessonIds: ["2.8.14"],
            resource: "algorithms",
          },
          {
            id: "v2-dsa-cost",
            title: "Time and space complexity",
            depth: "L1",
            lessonIds: ["2.8.2", "2.8.3", "v2-algorithm-measure"],
            resource: "algorithms",
          },
        ],
      },
      {
        title: "Operating systems and networks",
        topics: [
          {
            id: "0.2",
            title: "Operating systems and memory",
            depth: "L1",
            lessonIds: ["0.2.1", "0.2.9"],
            resource: "ostep",
          },
          {
            id: "0.3",
            title: "Networks, IP addresses, DNS and ports",
            depth: "L1",
            lessonIds: ["0.3.1", "0.3.4", "0.3.5", "0.3.7"],
            resource: "web",
          },
          {
            id: "v2-http-lifecycle",
            title: "HTTP requests and HTTPS",
            depth: "L1",
            lessonIds: [
              "0.3.10",
              "0.3.12",
              "0.3.13",
              "0.3.14",
              "0.3.11",
              "0.3.15",
            ],
            resource: "web",
          },
        ],
      },
    ],
  },
  {
    id: "backend",
    title: "SQL, Databases and Backend Engineering",
    purpose:
      "Build a validated FastAPI service that stores and retrieves PostgreSQL data.",
    categories: [
      {
        title: "SQL and PostgreSQL",
        topics: [
          {
            id: "1.6-sql",
            title: "Relational databases and SQL",
            depth: "L1",
            lessonIds: ["3.2.1"],
            resource: "postgres",
          },
          {
            id: "3.2",
            title: "Set up PostgreSQL",
            depth: "L2",
            lessonIds: ["3.2.2", "3.2.3"],
            resource: "postgres",
          },
          {
            id: "v2-db-columns",
            title: "Tables, columns and data types",
            depth: "L2",
            lessonIds: ["3.2.4", "3.2.5"],
            resource: "postgres",
          },
          {
            id: "v2-db-select",
            title: "Read and filter rows",
            depth: "L2",
            lessonIds: ["1.6-sql.4", "1.6-sql.8"],
            resource: "postgres",
          },
          {
            id: "v2-db-write",
            title: "Create, update and delete rows",
            depth: "L2",
            lessonIds: ["1.6-sql.5", "1.6-sql.6", "1.6-sql.7"],
            resource: "postgres",
          },
        ],
      },
      {
        title: "Database design",
        topics: [
          {
            id: "3.5",
            title: "Model relationships",
            depth: "L2",
            lessonIds: ["3.5.1", "3.2.11", "3.2.12"],
            resource: "postgres",
          },
          {
            id: "v2-db-constraints",
            title: "Primary and foreign keys",
            depth: "L2",
            lessonIds: ["3.2.6", "3.2.7", "3.2.8"],
            resource: "postgres",
          },
          {
            id: "v2-db-joins",
            title: "Join related tables",
            depth: "L3",
            lessonIds: ["1.6-sql.11", "v2-db-joins-exercise"],
            resource: "postgres",
          },
          {
            id: "v2-db-normalization",
            title: "Normalization basics",
            depth: "L1",
            lessonIds: ["3.2.21"],
            resource: "postgres",
          },
          {
            id: "v2-db-index",
            title: "Indexes",
            depth: "L2",
            lessonIds: ["3.2.18", "v2-db-index-exercise"],
            resource: "postgres",
          },
          {
            id: "v2-db-acid",
            title: "Transactions and rollback",
            depth: "L3",
            lessonIds: ["3.2.22", "3.2.23"],
            resource: "postgres",
          },
        ],
      },
      {
        title: "FastAPI services",
        topics: [
          {
            id: "v5-api-rest",
            title: "REST resources and endpoints",
            depth: "L1",
            lessonIds: ["7.1.2"],
            resource: "fastapi",
          },
          {
            id: "7.2",
            title: "Create a FastAPI service",
            depth: "L3",
            lessonIds: ["7.2.1", "7.2.3", "7.2.4"],
            resource: "fastapi",
          },
          {
            id: "v5-api-parameters",
            title: "Path, query and body parameters",
            depth: "L2",
            lessonIds: ["7.2.5", "7.2.6", "7.2.7"],
            resource: "fastapi",
          },
          {
            id: "v5-api-pydantic",
            title: "Request and response models",
            depth: "L3",
            lessonIds: ["7.2.8", "7.2.10", "v5-api-pydantic-study"],
            resource: "pydantic",
          },
          {
            id: "v5-api-validation",
            title: "Validation and safe error responses",
            depth: "L2",
            lessonIds: ["7.2.9", "v5-api-validation-study"],
            resource: "fastapi",
          },
          {
            id: "v5-api-authentication",
            title: "Authenticate requests",
            depth: "L2",
            lessonIds: ["7.1.10", "7.1.12"],
            resource: "fastapi",
          },
          {
            id: "v5-api-rbac",
            title: "Authorize users and roles",
            depth: "L3",
            lessonIds: ["7.1.11", "v5-api-rbac-study"],
            resource: "fastapi",
          },
          {
            id: "v5-api-postgres",
            title: "Connect FastAPI to PostgreSQL",
            depth: "L3",
            lessonIds: ["7.2.15", "v5-api-postgres-study"],
            resource: "postgres",
          },
        ],
      },
    ],
  },
  {
    id: "data",
    title: "Mathematics and Data Processing",
    purpose:
      "Use just enough math to understand a model and prepare a clean dataset.",
    categories: [
      {
        title: "Algebra and linear algebra",
        topics: [
          {
            id: "2.1",
            title: "Expressions and linear equations",
            depth: "L1",
            lessonIds: ["2.1.10", "2.1.11"],
            resource: "maths",
          },
          {
            id: "v2-math-functions",
            title: "Functions and graphs",
            depth: "L1",
            lessonIds: ["2.1.13", "2.1.15"],
            resource: "maths",
          },
          {
            id: "2.5",
            title: "Vectors",
            depth: "L1",
            lessonIds: ["2.5.2", "2.5.3"],
            resource: "linear-algebra",
          },
          {
            id: "v2-math-matrices",
            title: "Matrices and transpose",
            depth: "L1",
            lessonIds: ["2.5.6", "2.5.7", "2.5.9"],
            resource: "linear-algebra",
          },
          {
            id: "v2-math-matmul",
            title: "Matrix multiplication",
            depth: "L2",
            lessonIds: ["2.5.8", "v2-math-matmul-exercise"],
            resource: "linear-algebra",
          },
        ],
      },
      {
        title: "Probability and statistics",
        topics: [
          {
            id: "2.4",
            title: "Probability and events",
            depth: "L1",
            lessonIds: ["2.4.1", "2.4.2", "2.4.3"],
            resource: "statistics",
          },
          {
            id: "2.3",
            title: "Mean, median and spread",
            depth: "L2",
            lessonIds: ["2.3.2", "2.3.3", "2.3.6", "2.3.7"],
            resource: "statistics",
          },
        ],
      },
      {
        title: "Data preparation",
        topics: [
          {
            id: "4.1",
            title: "NumPy arrays and operations",
            depth: "L2",
            lessonIds: ["4.1.4", "4.1.5", "4.1.6"],
            resource: "numpy",
          },
          {
            id: "v2-data-pandas",
            title: "Pandas Series and DataFrames",
            depth: "L2",
            lessonIds: ["4.1.8", "v2-data-pandas-exercise"],
            resource: "pandas",
          },
          {
            id: "3.4",
            title: "Load, inspect and clean data",
            depth: "L3",
            lessonIds: ["4.1.9", "4.1.10", "4.1.11", "3.4-exercise"],
            resource: "pandas",
          },
          {
            id: "v2-data-splits",
            title: "Split data before preprocessing",
            depth: "L2",
            lessonIds: ["v2-data-splits-exercise"],
            resource: "sklearn",
          },
        ],
      },
    ],
  },
  {
    id: "ml",
    title: "Machine Learning and Deep Learning",
    purpose:
      "Train a prediction model, measure its errors and serve predictions through an API.",
    categories: [
      {
        title: "Learning from examples",
        topics: [
          {
            id: "4.2",
            title: "How models learn patterns",
            depth: "L1",
            lessonIds: ["4.2.1", "4.2.11"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-supervision",
            title: "Supervised and unsupervised learning",
            depth: "L1",
            lessonIds: ["4.2.3", "4.2.4"],
            resource: "sklearn",
          },
          {
            id: "4.3",
            title: "Linear regression",
            depth: "L2",
            lessonIds: ["4.3.1", "4.3-study"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-classification",
            title: "Classification",
            depth: "L2",
            lessonIds: ["v5-ml-classification-study"],
            resource: "sklearn",
          },
          {
            id: "4.4",
            title: "Clustering with K-means",
            depth: "L2",
            lessonIds: ["4.4.1", "4.4.2"],
            resource: "sklearn",
          },
        ],
      },
      {
        title: "Training and evaluation",
        topics: [
          {
            id: "4.6",
            title: "Feature engineering",
            depth: "L2",
            lessonIds: ["4.6.1", "4.6.2"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-estimators",
            title: "Train a scikit-learn pipeline",
            depth: "L3",
            lessonIds: ["v5-ml-estimators-study"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-validation",
            title: "Validate a trained model",
            depth: "L3",
            lessonIds: ["4.5.8", "v5-ml-validation-study"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-regression-metrics",
            title: "Measure prediction error",
            depth: "L2",
            lessonIds: ["4.5.10", "4.5.12"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-confusion",
            title: "Evaluate classification",
            depth: "L2",
            lessonIds: ["4.5.5", "4.5.2", "4.5.3", "4.5.4"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-fit",
            title: "Overfitting and underfitting",
            depth: "L1",
            lessonIds: ["4.2.16", "4.2.17"],
            resource: "sklearn",
          },
          {
            id: "v5-ml-serialization",
            title: "Save and reload a trained model",
            depth: "L3",
            lessonIds: ["v5-ml-serialization-study"],
            resource: "sklearn",
          },
        ],
      },
      {
        title: "Neural networks",
        topics: [
          {
            id: "5.1",
            title: "Neural network fundamentals",
            depth: "L1",
            lessonIds: ["5.1.2", "5.3.1"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-activations",
            title: "Activation functions",
            depth: "L1",
            lessonIds: ["5.1.9", "5.1.10"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-loss",
            title: "Loss functions",
            depth: "L1",
            lessonIds: ["5.1.13"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-backprop",
            title: "How backpropagation works",
            depth: "L1",
            lessonIds: ["5.1.15"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-optimizers",
            title: "Gradient descent and optimizers",
            depth: "L1",
            lessonIds: ["5.1.16", "5.1.17"],
            resource: "pytorch",
          },
        ],
      },
      {
        title: "PyTorch practice",
        topics: [
          {
            id: "5.2",
            title: "PyTorch fundamentals",
            depth: "L2",
            lessonIds: ["5.2.1", "5.2-study"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-tensors",
            title: "Tensors and shapes",
            depth: "L2",
            lessonIds: ["5.2.2", "5.2.3", "5.2.4"],
            resource: "pytorch",
          },
          {
            id: "v5-dl-loops",
            title: "Training, validation and inference",
            depth: "L2",
            lessonIds: ["5.2.11", "5.2.12", "v5-dl-loops-study"],
            resource: "pytorch",
          },
        ],
      },
    ],
  },
  {
    id: "llm",
    title: "LLM Engineering",
    purpose:
      "Understand how language models generate text and integrate one into a Python application.",
    categories: [
      {
        title: "Language and tokens",
        topics: [
          {
            id: "6.1",
            title: "Natural language processing",
            depth: "L1",
            lessonIds: ["6.1.1"],
            resource: "huggingface",
          },
          {
            id: "v5-nlp-normalization",
            title: "Text preprocessing",
            depth: "L2",
            lessonIds: ["6.1.2", "6.1.3"],
            resource: "huggingface",
          },
          {
            id: "v5-nlp-tokenization",
            title: "Tokens and tokenization",
            depth: "L2",
            lessonIds: ["6.1.4", "6.2.5"],
            resource: "huggingface",
          },
          {
            id: "v5-nlp-context",
            title: "Context windows",
            depth: "L1",
            lessonIds: ["6.2.8", "6.4.13"],
            resource: "huggingface",
          },
          {
            id: "v5-nlp-embeddings",
            title: "Token embeddings",
            depth: "L1",
            lessonIds: ["6.4.3", "6.1.12"],
            resource: "huggingface",
          },
        ],
      },
      {
        title: "Transformers and inference",
        topics: [
          {
            id: "v5-nlp-blocks",
            title: "Transformer architecture",
            depth: "L1",
            lessonIds: ["6.3.2", "6.3.3", "6.3.4"],
            resource: "huggingface",
          },
          {
            id: "6.3",
            title: "Self-attention",
            depth: "L1",
            lessonIds: ["6.3.5", "6.3.7"],
            resource: "huggingface",
          },
          {
            id: "6.6",
            title: "Hugging Face fundamentals",
            depth: "L2",
            lessonIds: ["6.6.1", "6.6.2", "6.6.6"],
            resource: "huggingface",
          },
          {
            id: "v5-nlp-inference",
            title: "Model inference",
            depth: "L1",
            lessonIds: ["6.4.1", "6.2.12"],
            resource: "huggingface",
          },
        ],
      },
      {
        title: "Building with LLM APIs",
        topics: [
          {
            id: "7.4",
            title: "Call an LLM API from Python",
            depth: "L3",
            lessonIds: ["7.4.5", "7.4.6", "7.4.8", "7.4-study"],
            resource: "",
          },
          {
            id: "6.7",
            title: "Write effective prompts",
            depth: "L2",
            lessonIds: ["6.7.6", "6.7.9", "6.7.13"],
            resource: "prompt-engineering",
          },
          {
            id: "v5-ai-structured",
            title: "Structured outputs",
            depth: "L2",
            lessonIds: ["7.4.13", "6.7.12"],
            resource: "pydantic",
          },
          {
            id: "v5-ai-tool-call",
            title: "Function and tool calling",
            depth: "L2",
            lessonIds: ["7.4.11", "v5-ai-tool-call-study"],
            resource: "",
          },
        ],
      },
    ],
  },
  {
    id: "retrieval",
    title: "RAG and AI Applications",
    purpose:
      "Turn documents into searchable evidence and generate answers grounded in retrieved text.",
    categories: [
      {
        title: "Prepare documents",
        topics: [
          {
            id: "v5-ingest-design",
            title: "Parse and clean a document",
            depth: "L2",
            lessonIds: ["8.3.4"],
            resource: "",
          },
          {
            id: "v5-rag-chunking",
            title: "Split text into chunks",
            depth: "L2",
            lessonIds: ["8.3.6", "v5-rag-chunking-study"],
            resource: "",
          },
          {
            id: "8.1",
            title: "Generate document embeddings",
            depth: "L2",
            lessonIds: ["8.1.2", "8.3.9"],
            resource: "huggingface",
          },
        ],
      },
      {
        title: "Vector search",
        topics: [
          {
            id: "8.2",
            title: "Store vectors in PostgreSQL with pgvector",
            depth: "L3",
            lessonIds: ["8.2.2", "8.2.6"],
            resource: "pgvector",
          },
          {
            id: "v5-rag-semantic-search",
            title: "Similarity search",
            depth: "L2",
            lessonIds: ["8.3.13", "8.1.9"],
            resource: "pgvector",
          },
          {
            id: "v5-rag-retrieval-flow",
            title: "Retrieve relevant passages",
            depth: "L3",
            lessonIds: ["8.3.11", "8.3.12", "v5-rag-retrieval-flow-study"],
            resource: "pgvector",
          },
        ],
      },
      {
        title: "Grounded answers",
        topics: [
          {
            id: "8.3",
            title: "Build a retrieval-augmented assistant",
            depth: "L3",
            lessonIds: ["8.3.1", "8.3.16", "8.3-study"],
            resource: "",
          },
          {
            id: "v5-rag-metrics",
            title: "Evaluate answers and retrieval",
            depth: "L2",
            lessonIds: ["8.3.18", "8.3.20", "v5-rag-metrics-study"],
            resource: "",
          },
          {
            id: "v5-rag-access-control",
            title: "Improve retrieval with metadata filters",
            depth: "L2",
            lessonIds: ["8.2.8", "8.4.13"],
            resource: "pgvector",
          },
        ],
      },
    ],
  },
  {
    id: "systems",
    title: "AI Systems and Backend Infrastructure",
    purpose:
      "Handle concurrent requests, keep costs predictable and recover from provider failures.",
    categories: [
      {
        title: "Concurrency",
        topics: [
          {
            id: "v5-async-loop",
            title: "Async programming and the event loop",
            depth: "L2",
            lessonIds: ["1.4.23", "v5-async-loop-study"],
            resource: "python",
          },
          {
            id: "v5-async-limits",
            title: "Bound concurrent requests",
            depth: "L2",
            lessonIds: ["v5-async-limits-study"],
            resource: "python",
          },
        ],
      },
      {
        title: "Redis and request limits",
        topics: [
          {
            id: "v5-sys-redis",
            title: "Redis fundamentals",
            depth: "L2",
            lessonIds: ["9.2.11", "9.2.12", "9.2.13"],
            resource: "redis",
          },
          {
            id: "9.2",
            title: "Caching and time to live",
            depth: "L2",
            lessonIds: ["9.2.1", "9.2.4", "9.2.5", "9.2.6", "9.2.8"],
            resource: "redis",
          },
          {
            id: "v5-sys-redis-cache",
            title: "Cache a FastAPI response",
            depth: "L3",
            lessonIds: ["v5-sys-redis-cache-study"],
            resource: "redis",
          },
          {
            id: "v5-sys-cache-invalidation",
            title: "Invalidate stale entries",
            depth: "L2",
            lessonIds: ["9.2.7", "9.2.17"],
            resource: "redis",
          },
          {
            id: "9.3",
            title: "Per-user rate limits",
            depth: "L2",
            lessonIds: ["9.3.1", "9.3.7", "9.3.16"],
            resource: "redis",
          },
          {
            id: "v5-sys-limiter",
            title: "Build a fixed-window limiter",
            depth: "L2",
            lessonIds: ["9.3.3"],
            resource: "redis",
          },
          {
            id: "v5-sys-distributed-limiter",
            title: "Share limits across workers",
            depth: "L3",
            lessonIds: ["9.3.11", "v5-sys-distributed-limiter-study"],
            resource: "redis",
          },
        ],
      },
      {
        title: "Background processing",
        topics: [
          {
            id: "v5-sys-workers",
            title: "Background jobs with Celery and Redis",
            depth: "L3",
            lessonIds: ["9.4.1", "v5-sys-workers-study"],
            resource: "celery",
          },
        ],
      },
      {
        title: "Model routing and cost",
        topics: [
          {
            id: "v5-ai-adapters",
            title: "Connect two LLM APIs",
            depth: "L2",
            lessonIds: ["7.4.4", "v5-ai-adapters-study"],
            resource: "",
          },
          {
            id: "11.2",
            title: "Route requests by model capability and cost",
            depth: "L3",
            lessonIds: ["11.2.1", "11.2.6", "11.2.7", "11.2-study"],
            resource: "",
          },
          {
            id: "7.6",
            title: "Fall back when a provider fails",
            depth: "L3",
            lessonIds: ["7.6.2", "7.6.6", "7.6-study"],
            resource: "builders",
          },
          {
            id: "v5-ai-retries",
            title: "Timeouts and bounded retries",
            depth: "L2",
            lessonIds: ["7.6.1", "7.6.3", "7.6.4", "v5-ai-retries-study"],
            resource: "builders",
          },
          {
            id: "7.5",
            title: "Count and report tokens",
            depth: "L2",
            lessonIds: ["7.5.7", "7.5-study"],
            resource: "",
          },
          {
            id: "v5-ai-cost-quotas",
            title: "Track cost and enforce budgets",
            depth: "L3",
            lessonIds: ["7.5.8", "7.5.9", "v5-ai-cost-quotas-study"],
            resource: "",
          },
        ],
      },
      {
        title: "Operating a reliable service",
        topics: [
          {
            id: "v5-prod-logs",
            title: "Structured logging",
            depth: "L2",
            lessonIds: ["10.8.2", "v5-prod-logs-study"],
            resource: "",
          },
          {
            id: "10.8",
            title: "Monitoring fundamentals",
            depth: "L1",
            lessonIds: ["10.8.3", "10.8.6"],
            resource: "",
          },
          {
            id: "9.1",
            title: "Basic system design",
            depth: "L1",
            lessonIds: ["9.1.1", "11.1.17"],
            resource: "builders",
          },
          {
            id: "9.6",
            title: "Throughput and performance",
            depth: "L2",
            lessonIds: ["9.1.6", "9.6-study"],
            resource: "",
          },
          {
            id: "v5-sys-availability",
            title: "Availability and reliability",
            depth: "L1",
            lessonIds: ["9.1.7", "9.1.8"],
            resource: "builders",
          },
        ],
      },
    ],
  },
  {
    id: "production",
    title: "Production and Deployment",
    purpose:
      "Test and secure your backend, package it in Docker and deploy it to AWS.",
    categories: [
      {
        title: "Testing and security",
        topics: [
          {
            id: "1.5",
            title: "Unit tests with pytest",
            depth: "L2",
            lessonIds: ["1.5.10", "1.5.9", "1.5.11"],
            resource: "pytest",
          },
          {
            id: "v5-api-testing",
            title: "Integration tests for an API",
            depth: "L3",
            lessonIds: ["7.3.12", "v5-api-testing-study"],
            resource: "pytest",
          },
          {
            id: "10.1",
            title: "Protect an API",
            depth: "L2",
            lessonIds: ["10.1.1", "10.1.10", "10.1.14", "10.1.16"],
            resource: "fastapi",
          },
          {
            id: "v5-prod-secrets",
            title: "Environment variables and secrets",
            depth: "L2",
            lessonIds: ["10.1.18", "10.1.17"],
            resource: "docker",
          },
        ],
      },
      {
        title: "Containers",
        topics: [
          {
            id: "v5-prod-docker",
            title: "Docker fundamentals",
            depth: "L1",
            lessonIds: ["10.5.1"],
            resource: "docker",
          },
          {
            id: "v5-prod-image",
            title: "Build and run a Docker image",
            depth: "L2",
            lessonIds: ["10.5.3", "10.5.5", "10.5.6", "10.5.7", "10.5.8"],
            resource: "docker",
          },
          {
            id: "v5-prod-compose",
            title: "Run services with Docker Compose",
            depth: "L3",
            lessonIds: ["10.5.11", "v5-prod-compose-study"],
            resource: "docker",
          },
        ],
      },
      {
        title: "Deployment and operations",
        topics: [
          {
            id: "v5-prod-iam",
            title: "AWS access and permissions",
            depth: "L1",
            lessonIds: ["10.6.9", "v5-prod-iam-study"],
            resource: "aws",
          },
          {
            id: "v5-prod-aws-compute",
            title: "Deploy the backend on AWS",
            depth: "L3",
            lessonIds: [
              "10.6.1",
              "10.6.5",
              "10.6.12",
              "v5-prod-aws-compute-study",
            ],
            resource: "aws",
          },
          {
            id: "v5-prod-ci",
            title: "Automate testing and deployment",
            depth: "L2",
            lessonIds: ["10.7.2", "10.7.3", "10.7.4", "v5-prod-ci-study"],
            resource: "github-actions",
          },
          {
            id: "v5-prod-cloud-health",
            title: "Monitor a deployed service",
            depth: "L3",
            lessonIds: ["10.6.15", "v5-prod-cloud-health-study"],
            resource: "aws",
          },
          {
            id: "v2-db-optimize",
            title: "Find and fix a slow query",
            depth: "L2",
            lessonIds: ["3.2.20", "v2-db-optimize-exercise"],
            resource: "postgres",
          },
        ],
      },
    ],
  },
];

export const plans = learningStages.flatMap((stage) =>
  stage.categories.flatMap((category) =>
    category.topics.map((topic) => ({
      ...topic,
      stageId: stage.id,
      category: category.title,
    })),
  ),
);
export const planById = new Map(plans.map((plan) => [plan.id, plan]));
export const focusedTopicIds = plans.map((plan) => plan.id);
export const focusedResourceIds = new Set(
  plans.map((plan) => plan.resource).filter(Boolean),
);
export const mergedTopicInto: Record<string, string> = {
  "v2-git-team": "v2-code-review",
  "v2-dsa-big-o": "v2-dsa-cost",
  "7.1": "v2-http-lifecycle",
  "v2-rest": "v5-api-rest",
  "v2-api-contracts": "v5-api-rest",
  "1.3": "v2-py-classes",
  "v2-py-structure": "v2-py-imports",
  "v2-db-schema": "v2-db-columns",
  "v2-db-explain": "v2-db-optimize",
  "v2-data-anomalies": "3.4",
  "4.5": "v5-ml-confusion",
  "v5-ml-workflow": "4.2",
  "v5-dl-forward": "5.1",
  "5.3": "v5-nlp-blocks",
  "v5-dl-attention": "6.3",
  "v5-rag-distance": "v5-rag-semantic-search",
  "v5-rag-chunk-tradeoffs": "v5-rag-chunking",
  "v2-py-async": "v5-async-loop",
  "v5-api-request-logging": "v5-prod-logs",
  "v5-api-secrets": "v5-prod-secrets",
  "10.3": "v5-api-testing",
};
export function focusedPrerequisites(id: string) {
  const index = focusedTopicIds.indexOf(id);
  return index > 0 ? [focusedTopicIds[index - 1]] : [];
}

export const focusedPractice: Record<
  string,
  { task: string; checks: string[] }
> = {
  "1.1": {
    task: "Install Python, save print('Hello, ONEDAY!') in hello.py and run it from a terminal. Change the message and run the file again.",
    checks: [
      "A Python 3 version appears when you check the installation.",
      "Running hello.py prints your edited message.",
    ],
  },
  "v2-py-interpreter": {
    task: "Explain how a saved Python file becomes output. Compare running a file with entering a line in the Python interpreter.",
    checks: [
      "You can explain when a line runs in the prompt and when a saved file runs.",
      "You can predict the output before running the script.",
    ],
  },
  "v2-py-values": {
    task: "Store a name, an item count, a price and a true or false flag. Print each value and use type() to check your predictions.",
    checks: [
      "The four values have types str, int, float and bool.",
      "You can explain why '3' and 3 have different types.",
    ],
  },
  "v2-py-comprehensions": {
    task: "Turn a loop that keeps positive numbers into a list comprehension. Check that both versions return the same list.",
    checks: [
      "Zero and negative values are excluded.",
      "Both versions preserve order and handle an empty list.",
    ],
  },
  "v2-py-venv": {
    task: "Create a virtual environment with python -m venv .venv. Activate it and use python -m pip list to inspect its packages.",
    checks: [
      "The active Python executable belongs to .venv.",
      "You can show the packages installed in that environment.",
    ],
  },
  "v5-ingest-design": {
    task: "Read a plain-text document, normalize whitespace, and keep its source name and section headings for citations.",
    checks: [
      "The cleaned text contains the original words in order.",
      "You can trace a passage back to its file and section.",
    ],
  },
  "v5-rag-chunking": {
    task: "Split that document at paragraph boundaries. Limit the size of each chunk and keep its source and position.",
    checks: [
      "Each chunk fits your size limit and carries its source and position.",
      "You can put the chunks back in order without losing a paragraph.",
    ],
  },
  "v5-sys-workers": {
    task: "Run a Celery worker with Redis as the broker. Submit a document from FastAPI, return a job ID and check the result after the worker finishes.",
    checks: [
      "The endpoint returns a job ID while the worker processes the document.",
      "Looking up that ID returns the correct result after completion.",
    ],
  },
  "v5-sys-limiter": {
    task: "Count requests per user in a fixed time window. Allow the first five, return HTTP 429 for the sixth and allow a new request in the next window.",
    checks: [
      "The sixth request in one window returns HTTP 429.",
      "A second user has an independent allowance and the count resets in the next window.",
    ],
  },
  "v5-sys-distributed-limiter": {
    task: "Run two API workers against the same Redis counter. Verify concurrent requests share one quota and the counter expires at the window boundary.",
    checks: [
      "Requests to either worker count toward the same user limit.",
      "The shared counter expires and the next window accepts requests.",
    ],
  },
  "v5-ai-cost-quotas": {
    task: "Use the provider's input and output token counts and their respective rates to calculate the cost of a request. Add the cost to the user's daily total.",
    checks: [
      "A manual calculation with separate input and output rates matches your result.",
      "Two requests update only the correct user's total.",
    ],
  },
  "v5-dl-loops": {
    task: "Train a small PyTorch model, check validation loss, then use model.eval() and torch.inference_mode() to predict on a new example.",
    checks: [
      "Validation leaves the trained weights unchanged.",
      "Inference returns one prediction for the new example without recording gradients.",
    ],
  },
};
