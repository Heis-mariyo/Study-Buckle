export interface StudySubject {
  id: string;
  code: string;
  name: string;
  topicsCount: number;
  resourcesCount: number;
  progress: number;
  lastStudied: string;
  accent: "indigo" | "teal" | "amber";
}

export interface StudyResource {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  type: "Handout" | "Past Questions" | "Summary" | "Flashcard Deck";
  updatedAt: string;
  sizeOrCount: string;
  verified: boolean;
  progress: number;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  topic: string;
}

export interface FlashcardDeck {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  cards: FlashcardItem[];
  lastReviewed: string;
}

export interface TutorialQuestion {
  id: string;
  subjectCode: string;
  topic: string;
  type: "mcq" | "theory";
  difficulty: "Foundation" | "Intermediate" | "Exam Level";
  verified: boolean;
  question: string;
  options?: string[];
  correctOption?: string;
  explanation: string;
}

export const STUDY_SUBJECTS: StudySubject[] = [
  {
    id: "econ-101",
    code: "ECON 101",
    name: "Introduction to Microeconomics",
    topicsCount: 8,
    resourcesCount: 14,
    progress: 78,
    lastStudied: "2 hours ago",
    accent: "indigo",
  },
  {
    id: "gst-101",
    code: "GST 101",
    name: "Logic & Critical Thinking",
    topicsCount: 5,
    resourcesCount: 9,
    progress: 64,
    lastStudied: "Yesterday",
    accent: "teal",
  },
  {
    id: "mth-202",
    code: "MTH 202",
    name: "Multivariable Calculus",
    topicsCount: 10,
    resourcesCount: 12,
    progress: 45,
    lastStudied: "3 days ago",
    accent: "amber",
  },
  {
    id: "csc-204",
    code: "CSC 204",
    name: "Data Structures & Algorithms",
    topicsCount: 7,
    resourcesCount: 11,
    progress: 86,
    lastStudied: "4 days ago",
    accent: "teal",
  },
];

export const STUDY_RESOURCES: StudyResource[] = [
  {
    id: "res-1",
    title: "Market Equilibrium & Price Elasticity Handout",
    subjectCode: "ECON 101",
    subjectName: "Microeconomics",
    type: "Handout",
    updatedAt: "2 hours ago",
    sizeOrCount: "2.4 MB • 18 pages",
    verified: true,
    progress: 85,
  },
  {
    id: "res-2",
    title: "2022–2024 Microeconomics Past Paper Pack",
    subjectCode: "ECON 101",
    subjectName: "Microeconomics",
    type: "Past Questions",
    updatedAt: "Yesterday",
    sizeOrCount: "24 questions",
    verified: true,
    progress: 60,
  },
  {
    id: "res-3",
    title: "Propositional Logic & Fallacies Summary",
    subjectCode: "GST 101",
    subjectName: "Logic & Philosophy",
    type: "Summary",
    updatedAt: "Yesterday",
    sizeOrCount: "6 key sections",
    verified: true,
    progress: 100,
  },
  {
    id: "res-4",
    title: "Partial Derivatives & Gradients Deck",
    subjectCode: "MTH 202",
    subjectName: "Calculus II",
    type: "Flashcard Deck",
    updatedAt: "3 days ago",
    sizeOrCount: "18 cards",
    verified: false,
    progress: 45,
  },
  {
    id: "res-5",
    title: "Trees, Graphs & Traversal Notes",
    subjectCode: "CSC 204",
    subjectName: "Data Structures",
    type: "Handout",
    updatedAt: "4 days ago",
    sizeOrCount: "3.1 MB • 22 pages",
    verified: true,
    progress: 90,
  },
  {
    id: "res-6",
    title: "Consumer Choice & Indifference Curves",
    subjectCode: "ECON 101",
    subjectName: "Microeconomics",
    type: "Summary",
    updatedAt: "5 days ago",
    sizeOrCount: "4 key sections",
    verified: true,
    progress: 70,
  },
];

export const FLASHCARD_DECKS: FlashcardDeck[] = [
  {
    id: "deck-econ",
    title: "Market Forces & Elasticity",
    subjectCode: "ECON 101",
    subjectName: "Microeconomics",
    lastReviewed: "2 hours ago",
    cards: [
      {
        id: "ec-1",
        topic: "Demand Theory",
        front: "Law of Demand",
        back: "Ceteris paribus, as the price of a good increases, the quantity demanded decreases, and vice versa.",
      },
      {
        id: "ec-2",
        topic: "Core Concepts",
        front: "Opportunity Cost",
        back: "The value of the next best alternative foregone when making a choice.",
      },
      {
        id: "ec-3",
        topic: "Elasticity",
        front: "Price Elasticity of Demand (PED)",
        back: "Percentage change in quantity demanded divided by percentage change in price. |PED| > 1 is elastic.",
      },
      {
        id: "ec-4",
        topic: "Market Equilibrium",
        front: "Price Ceiling",
        back: "A legally established maximum price below equilibrium, which typically creates a persistent shortage.",
      },
      {
        id: "ec-5",
        topic: "Consumer Theory",
        front: "Diminishing Marginal Utility",
        back: "Each additional unit of a good consumed adds less extra satisfaction than the previous unit.",
      },
    ],
  },
  {
    id: "deck-gst",
    title: "Logic & Valid Arguments",
    subjectCode: "GST 101",
    subjectName: "Logic & Philosophy",
    lastReviewed: "Yesterday",
    cards: [
      {
        id: "gs-1",
        topic: "Deductive Logic",
        front: "Sound Argument",
        back: "A deductive argument that is both logically valid and has all true premises.",
      },
      {
        id: "gs-2",
        topic: "Fallacies",
        front: "Ad Hominem",
        back: "Attacking the character or motive of the person making an argument rather than addressing the argument itself.",
      },
      {
        id: "gs-3",
        topic: "Inference Rules",
        front: "Modus Ponens",
        back: "If P then Q; P is true; therefore Q must be true.",
      },
      {
        id: "gs-4",
        topic: "Fallacies",
        front: "Straw Man Fallacy",
        back: "Misrepresenting or exaggerating an opponent's position to make it easier to refute.",
      },
    ],
  },
  {
    id: "deck-csc",
    title: "Trees, Graphs & Complexity",
    subjectCode: "CSC 204",
    subjectName: "Data Structures",
    lastReviewed: "4 days ago",
    cards: [
      {
        id: "cs-1",
        topic: "Asymptotic Analysis",
        front: "Binary Search Time Complexity",
        back: "O(log n) worst and average case on a sorted array, because the search space halves each step.",
      },
      {
        id: "cs-2",
        topic: "Graph Traversal",
        front: "Breadth-First Search (BFS)",
        back: "Explores a graph level by level using a Queue; guarantees the shortest path in unweighted graphs.",
      },
      {
        id: "cs-3",
        topic: "Trees",
        front: "Binary Search Tree Invariant",
        back: "For every node, all keys in its left subtree are smaller and all keys in its right subtree are larger.",
      },
    ],
  },
];

export const TUTORIAL_QUESTIONS: TutorialQuestion[] = [
  {
    id: "tq-1",
    subjectCode: "ECON 101",
    topic: "Market Structures",
    type: "mcq",
    difficulty: "Foundation",
    verified: true,
    question:
      "Which market structure is characterised by a single seller, a unique product with no close substitutes, and high barriers to entry?",
    options: [
      "Perfect Competition",
      "Monopoly",
      "Oligopoly",
      "Monopolistic Competition",
    ],
    correctOption: "Monopoly",
    explanation:
      "A monopoly has a single firm supplying the entire market. High legal, technological, or resource barriers prevent rival firms from entering.",
  },
  {
    id: "tq-2",
    subjectCode: "ECON 101",
    topic: "Elasticity & Taxation",
    type: "mcq",
    difficulty: "Intermediate",
    verified: true,
    question:
      "When demand for a good is relatively inelastic compared to supply, who bears the larger share of an excise tax?",
    options: [
      "Producers bear the entire burden",
      "Consumers bear the larger share",
      "Tax burden is split 50/50",
      "Government absorbs the deadweight loss",
    ],
    correctOption: "Consumers bear the larger share",
    explanation:
      "Tax incidence falls more heavily on the more inelastic side of the market. Because consumers are less responsive to price changes, producers can pass most of the tax onto them.",
  },
  {
    id: "tq-3",
    subjectCode: "ECON 101",
    topic: "Macro vs Micro",
    type: "theory",
    difficulty: "Intermediate",
    verified: true,
    question:
      "Explain the primary distinction between Microeconomics and Macroeconomics, giving two concrete policy examples for each.",
    explanation:
      "Microeconomics examines individual decision-makers—households, firms, and specific markets (e.g., rent ceilings, minimum wage in a sector). Macroeconomics examines economy-wide aggregates such as inflation, GDP growth, and unemployment (e.g., central bank interest rates, national fiscal stimulus).",
  },
  {
    id: "tq-4",
    subjectCode: "GST 101",
    topic: "Deductive Validity",
    type: "mcq",
    difficulty: "Foundation",
    verified: true,
    question:
      "Can a valid deductive argument have false premises and a false conclusion?",
    options: [
      "No, valid arguments always have true conclusions",
      "Yes, validity depends only on logical structure",
      "Only if the argument is inductive",
      "No, false premises always make an argument invalid",
    ],
    correctOption: "Yes, validity depends only on logical structure",
    explanation:
      "Validity means that IF the premises were true, the conclusion would necessarily follow. An argument can be valid with false premises; soundness requires both validity and true premises.",
  },
  {
    id: "tq-5",
    subjectCode: "CSC 204",
    topic: "Graph Algorithms",
    type: "mcq",
    difficulty: "Exam Level",
    verified: true,
    question:
      "Which data structure is used to manage vertices in a standard iterative Breadth-First Search (BFS)?",
    options: ["Stack", "Queue (FIFO)", "Min-Heap", "Hash Set only"],
    correctOption: "Queue (FIFO)",
    explanation:
      "BFS visits neighbours in order of distance from the source. A FIFO Queue ensures all nodes at depth d are processed before any node at depth d + 1.",
  },
];

export const WEEKLY_STUDY_HOURS = [
  { day: "Mon", hours: 1.5 },
  { day: "Tue", hours: 2.2 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 2.6 },
  { day: "Fri", hours: 1.2 },
  { day: "Sat", hours: 3.0 },
  { day: "Sun", hours: 2.1 },
];
