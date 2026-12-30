export type SubjectKind = 'theory' | 'practical';

export type SubjectId =
  | 'pm'
  | 'cs'
  | 'dabi'
  | 'ism'
  | 'nm2'
  | 'ee2'
  | 'dabi-cs-prac'
  | 'cloud-testing-prac'
  | 'gis-prac'
  | 'nm2-prac';

export interface MathBlock {
  label?: string;
  latex: string;
  display?: boolean;
  note?: string;
}

export interface CodeSnippet {
  title?: string;
  language: string;
  code: string;
  caption?: string;
}

export interface AnswerPoint {
  heading: string;
  text: string;
}

export interface DataTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedStep {
  title: string;
  latex?: string;
  detail: string;
  table?: DataTable;
}

export interface WorkedExample {
  problem: string;
  given: string[];
  steps: WorkedStep[];
  finalAnswer: string;
  answerLatex?: string;
}

export interface TheoryQuestion {
  id: string;
  number: number;
  subtopic: string;
  question: string;
  marks: 5 | 10;
  questionType?: 'standard' | 'essay' | 'short-note' | 'numerical';
  tags?: string[];
  definition: string;
  points: AnswerPoint[];
  example?: {
    title: string;
    text: string;
  };
  formulas?: MathBlock[];
  workedExample?: WorkedExample;
  diagramId?: string;
}

export interface ComparisonTable {
  id: string;
  title: string;
  aspectHeader?: string;
  leftHeader: string;
  rightHeader: string;
  thirdHeader?: string;
  rows: {
    aspect: string;
    left: string;
    right: string;
    third?: string;
  }[];
  module?: 1 | 2;
}

export interface DiagramRef {
  id: string;
  title: string;
  caption: string;
}

export interface CheatSheetItem {
  term: string;
  definition: string;
  formulaLatex?: string;
  category?: string;
}

export interface QuizQuestion {
  id: string;
  module: 1 | 2;
  question: string;
  questionLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TheoryModule {
  moduleNumber: 1 | 2;
  title: string;
  hours?: string;
  syllabusTopics: string[];
  questions: TheoryQuestion[];
  tables: ComparisonTable[];
  diagrams: DiagramRef[];
}

export interface SubjectMeta {
  id: SubjectId;
  order: number;
  code: string;
  shortName: string;
  name: string;
  kind: SubjectKind;
  vertical: string;
  credits: number;
  hours: number;
  totalMarks: number;
  internalMarks: number;
  externalMarks: number;
  examDuration: string;
  paperPattern: string;
  accentColor: string;
  badgeColor: string;
  summary: string;
  textbooks: string[];
  courseCodeNote?: string;
}

export interface TheorySubject extends SubjectMeta {
  kind: 'theory';
  modules: [TheoryModule, TheoryModule];
  cheatSheet: CheatSheetItem[];
  quiz: QuizQuestion[];
}

export interface VivaItem {
  q: string;
  a: string;
}

export interface PracticalItem {
  id: string;
  number: number;
  syllabusNumber?: string;
  title: string;
  tool?: string;
  aim: string;
  prerequisites?: string[];
  theoryBrief: string;
  diagramId?: string;
  addressingTable?: DataTable;
  formulas?: MathBlock[];
  workedExample?: WorkedExample;
  steps: string[];
  codeBlocks: CodeSnippet[];
  expectedOutput?: string;
  verificationSteps?: string[];
  vivaQuestions: VivaItem[];
}

export interface PracticalModule {
  moduleNumber: 1 | 2;
  title: string;
  subtitle?: string;
  items: PracticalItem[];
  diagrams?: DiagramRef[];
}

export interface PracticalSubject extends SubjectMeta {
  kind: 'practical';
  modules: [PracticalModule, PracticalModule];
  cheatSheet: CheatSheetItem[];
  quiz: QuizQuestion[];
}

export type AnySubject = TheorySubject | PracticalSubject;

export interface QuizScoreRecord {
  bestPercent: number;
  bestScore: number;
  total: number;
  attempts: number;
  lastDate: string;
}

export interface StudyProgress {
  revisedIds: string[];
  bookmarkedIds: string[];
  quizScores: Record<string, QuizScoreRecord>;
}

export type FontSizeOption = 14 | 16 | 18 | 20;
export type PrintScope = 'full' | 'mod1' | 'mod2' | 'cheatsheet';
