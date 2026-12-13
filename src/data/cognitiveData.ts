export interface ModuleSpec {
  id: string;
  number: string;
  category: 'neuro' | 'pedagogy' | 'neurodiversity';
  categoryLabel: string;
  verificationScore: string;
  title: string;
  summary: string;
  keyMetaphor: string;
  coreRule: string;
  deepDive: {
    sourceRef: string;
    principle: string;
    takeaways: string[];
    classroomMove: string;
  };
  accentColor: 'cobalt' | 'tangerine' | 'emerald' | 'violet';
}

export interface InstructionStep {
  step: string;
  title: string;
  actor: string;
  summary: string;
  rule: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const HERO_METRICS = [
  { label: 'Working Memory Limit', value: '4 Slots', detail: 'Quadrupus capacity cap' },
  { label: 'Optimal Accuracy', value: '85.0%', detail: 'Peak neural plasticity zone' },
  { label: 'Memory Pathways', value: '2 Systems', detail: 'Hippocampus + Basal Ganglia' },
  { label: 'Spaced Rhythm', value: '5 × 1 hr', detail: 'Daily retrieval vs cramming' },
];

export const INSTRUCTION_STEPS: InstructionStep[] = [
  {
    step: '01',
    title: 'I Do',
    actor: 'Teacher models step',
    summary: 'Show one clean worked example at a time so working memory stays focused on the pattern rather than guessing blind.',
    rule: 'Strip extraneous visual details (Kaminski principle) so learners lock onto the core structure.',
  },
  {
    step: '02',
    title: 'We Do',
    actor: 'Guided joint practice',
    summary: 'Solve problems together with immediate feedback, gradually dropping hints as learners build confidence.',
    rule: 'Keep error rate near 15% so prediction errors drive synaptic updates without triggering overload.',
  },
  {
    step: '03',
    title: 'You Do',
    actor: 'Independent retrieval',
    summary: 'Remove scaffolding completely once mastery clicks—like removing training wheels in Flash Anzan abacus training.',
    rule: 'Prevent the Expertise Reversal Effect by stepping back before heavy scaffolding slows fluent thinkers.',
  },
];

export const CURRICULUM_MODULES: ModuleSpec[] = [
  {
    id: 'mod-01',
    number: 'Module 01',
    category: 'neuro',
    categoryLabel: 'Neural Mechanisms',
    verificationScore: '85% Verified',
    title: 'Dual Learning Systems & Working Memory',
    summary:
      'Explains how focused and diffuse modes alternate like breathing, and how deliberate practice moves skills from conscious effort into automatic basal ganglia pathways.',
    keyMetaphor: 'Driving a car — shifting from conscious steps to automatic flow.',
    coreRule: 'Break complex procedures into four or fewer manageable chunks.',
    deepDive: {
      sourceRef: 'Making Math Click · Module 1 (Videos 1-2 to 1-7)',
      principle: 'The Quadrupus Capacity Constraint',
      takeaways: [
        'Adult working memory (Declarative / Hippocampus) holds roughly 4 raw items simultaneously.',
        'Repeated practice compresses multi-step procedures into single basal ganglia chunks.',
        'Diffuse mode runs background consolidation when you step away from intense focus.',
      ],
      classroomMove: 'Pause between concept chunks and let learners recall steps before introducing the next variable.',
    },
    accentColor: 'cobalt',
  },
  {
    id: 'mod-02',
    number: 'Module 02',
    category: 'pedagogy',
    categoryLabel: 'Instructional Design',
    verificationScore: '100% Verified',
    title: 'Direct Instruction & Expertise Reversal',
    summary:
      'Details systematic scaffolding using "I Do, We Do, You Do" sequences, then removing training wheels as soon as learners achieve fluency.',
    keyMetaphor: 'Flash Anzan progressive abacus training — fast visual chunking.',
    coreRule: 'Strip extraneous visual clutter so attention hits the mathematical structure (Kaminski).',
    deepDive: {
      sourceRef: 'Making Math Click · Module 2 & Wilson et al. (2019)',
      principle: 'Calibration & Scaffolding Fade-Out',
      takeaways: [
        'Novices need explicit worked examples because discovery-only tasks overwhelm 4-slot working memory.',
        'Once a schema forms, continuing heavy scaffolding slows experts down (Expertise Reversal Effect).',
        'Target roughly 85% accuracy during practice to maximize productive prediction errors.',
      ],
      classroomMove: 'Use clean minimalist diagrams without decorative stories during initial concept acquisition.',
    },
    accentColor: 'tangerine',
  },
  {
    id: 'mod-03',
    number: 'Module 03',
    category: 'pedagogy',
    categoryLabel: 'Instructional Design',
    verificationScore: '100% Verified',
    title: 'Spaced Repetition & Deeper Extensions',
    summary:
      'Replaces a 5-hour cram session with 1-hour daily retrieval across 5 days, treating sleep as an overnight construction crew for neocortical links.',
    keyMetaphor: 'Bricklaying mortar — letting neural connections cure overnight.',
    coreRule: 'Go deeper on current concepts rather than jumping prematurely to unrelated topics.',
    deepDive: {
      sourceRef: 'Making Math Click · Module 3',
      principle: 'Sleep-Mediated Consolidation',
      takeaways: [
        'Cramming creates fragile temporary traces in the hippocampus that fade rapidly after exams.',
        'Spacing retrieval across multiple sleep cycles transfers durable patterns into the neocortex.',
        'Frequent low-stakes mini-whiteboard checks expose misconceptions before they harden.',
      ],
      classroomMove: 'Run 2-minute mini-whiteboard checks mid-lesson rather than waiting for an end-of-unit test.',
    },
    accentColor: 'emerald',
  },
  {
    id: 'mod-04',
    number: 'Module 04',
    category: 'neurodiversity',
    categoryLabel: 'Neurodiversity',
    verificationScore: '85% Verified',
    title: 'Neurodiverse Seesaw & Reward Prediction',
    summary:
      'Examines how dyslexia, ADHD, and autism shift the balance between declarative and procedural systems, creating compensatory neural strengths.',
    keyMetaphor: 'The Cognitive Seesaw — one pathway adapts when the other faces friction.',
    coreRule: 'Use consistent visual marble charts for word problems to eliminate working-memory clutter.',
    deepDive: {
      sourceRef: 'Making Math Click · Module 4 (Video 4-4 & Neurodiversity)',
      principle: 'Compensatory Architecture & Dopamine Salience',
      takeaways: [
        'Learners with procedural friction often develop powerful declarative big-picture reasoning.',
        'Unpredictable positive feedback triggers dopamine reward prediction errors that boost focus.',
        'Interleaved practice forces active strategy discrimination instead of mechanical autopilot.',
      ],
      classroomMove: 'Mix problem types in practice sets and standardize visual templates for multi-step word problems.',
    },
    accentColor: 'violet',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'How many items can adult working memory hold at one time?',
    options: ['About 4 items', 'About 12 items', 'Unlimited items'],
    answerIndex: 0,
    explanation:
      'Working memory holds roughly 4 items simultaneously. Chunking skills into basal ganglia schemas frees those slots.',
  },
  {
    id: 2,
    question: 'What happens when a fluent learner keeps receiving heavy step-by-step scaffolding?',
    options: [
      'Learning speed doubles',
      'The expertise reversal effect slows progress',
      'Basal ganglia activity stops completely',
    ],
    answerIndex: 1,
    explanation:
      'Advanced learners perform better once training wheels come off—redundant guidance competes with automatic schemas.',
  },
  {
    id: 3,
    question: 'Why does interleaved practice outperform blocked repetition?',
    options: [
      'It eliminates all prediction errors',
      'It forces the brain to choose the right strategy per problem',
      'It skips declarative reasoning altogether',
    ],
    answerIndex: 1,
    explanation:
      'Interleaving breaks mechanical autopilot and trains the brain to discriminate between problem types under real test conditions.',
  },
];
