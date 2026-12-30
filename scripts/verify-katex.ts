import katex from 'katex';
import { writeFileSync } from 'node:fs';
import { pmSubject } from '../src/data/subjects/pm';
import { csSubject } from '../src/data/subjects/cs';
import { dabiSubject } from '../src/data/subjects/dabi';
import { ismSubject } from '../src/data/subjects/ism';
import { nm2Subject } from '../src/data/subjects/nm2';
import { ee2Subject } from '../src/data/subjects/ee2';
import { dabiCsPractical } from '../src/data/subjects/dabiCsPractical';
import { cloudTestingPractical } from '../src/data/subjects/cloudTestingPractical';
import { gisPractical } from '../src/data/subjects/gisPractical';
import { nm2Practical } from '../src/data/subjects/nm2Practical';
import type { AnySubject } from '../src/types/syllabus';

const subjects: AnySubject[] = [
  pmSubject,
  csSubject,
  dabiSubject,
  ismSubject,
  nm2Subject,
  ee2Subject,
  dabiCsPractical,
  cloudTestingPractical,
  gisPractical,
  nm2Practical,
];

let errors = 0;
let checked = 0;
const perSubject: Record<string, { checked: number; errors: number }> = {};

function checkLatex(subId: string, src: string, latex: string, display: boolean) {
  checked++;
  perSubject[subId].checked++;
  try {
    katex.renderToString(latex, { displayMode: display, throwOnError: true, strict: 'ignore' });
  } catch (e) {
    errors++;
    perSubject[subId].errors++;
    console.error(`KATEX ERROR [${src}]: ${(e as Error).message} | INPUT: ${latex}`);
  }
}

function scanText(subId: string, src: string, text: string | undefined) {
  if (!text || !text.includes('$')) return;
  let i = 0;
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (text[i] === '$' && text[i + 1] === '$') {
      const end = text.indexOf('$$', i + 2);
      if (end !== -1) {
        checkLatex(subId, src, text.slice(i + 2, end).trim(), true);
        i = end + 2;
        continue;
      }
    }
    if (text[i] === '$' && i + 1 < text.length && text[i + 1] !== ' ' && text[i + 1] !== '\n') {
      let end = text.indexOf('$', i + 1);
      while (end !== -1 && text[end - 1] === '\\') end = text.indexOf('$', end + 1);
      if (end !== -1 && end > i + 1 && text[end - 1] !== ' ') {
        const cand = text.slice(i + 1, end);
        if (!cand.includes('\n')) {
          checkLatex(subId, src, cand, false);
          i = end + 1;
          continue;
        }
      }
    }
    i++;
  }
}

for (const s of subjects) {
  perSubject[s.id] = { checked: 0, errors: 0 };
  for (const cs of s.cheatSheet) {
    scanText(s.id, `${s.id}.cs.${cs.term}`, cs.definition);
    if (cs.formulaLatex) checkLatex(s.id, `${s.id}.cs.${cs.term}.latex`, cs.formulaLatex, true);
  }
  for (const q of s.quiz) {
    scanText(s.id, `${q.id}.q`, q.question);
    if (q.questionLatex) checkLatex(s.id, `${q.id}.qlatex`, q.questionLatex, true);
    q.options.forEach((o, idx) => scanText(s.id, `${q.id}.opt${idx}`, o));
    scanText(s.id, `${q.id}.exp`, q.explanation);
  }
  if (s.kind === 'theory') {
    for (const m of s.modules) {
      for (const t of m.tables) {
        t.rows.forEach((r, ri) => {
          scanText(s.id, `${t.id}.r${ri}.a`, r.aspect);
          scanText(s.id, `${t.id}.r${ri}.l`, r.left);
          scanText(s.id, `${t.id}.r${ri}.r`, r.right);
          scanText(s.id, `${t.id}.r${ri}.t`, r.third);
        });
      }
      for (const q of m.questions) {
        scanText(s.id, `${q.id}.q`, q.question);
        scanText(s.id, `${q.id}.def`, q.definition);
        q.points.forEach((p, pi) => {
          scanText(s.id, `${q.id}.p${pi}.h`, p.heading);
          scanText(s.id, `${q.id}.p${pi}.t`, p.text);
        });
        q.formulas?.forEach((f, fi) => checkLatex(s.id, `${q.id}.f${fi}`, f.latex, true));
        if (q.example) scanText(s.id, `${q.id}.ex`, q.example.text);
        if (q.workedExample) {
          scanText(s.id, `${q.id}.we.prob`, q.workedExample.problem);
          q.workedExample.given.forEach((g, gi) => scanText(s.id, `${q.id}.we.g${gi}`, g));
          q.workedExample.steps.forEach((st, si) => {
            scanText(s.id, `${q.id}.we.s${si}.d`, st.detail);
            if (st.latex) checkLatex(s.id, `${q.id}.we.s${si}.l`, st.latex, true);
            st.table?.headers.forEach((h, hi) => scanText(s.id, `${q.id}.we.s${si}.th${hi}`, h));
            st.table?.rows.forEach((rw, rwi) =>
              rw.forEach((c, ci) => scanText(s.id, `${q.id}.we.s${si}.r${rwi}c${ci}`, c))
            );
          });
          scanText(s.id, `${q.id}.we.ans`, q.workedExample.finalAnswer);
          if (q.workedExample.answerLatex) {
            checkLatex(s.id, `${q.id}.we.ansLatex`, q.workedExample.answerLatex, false);
          }
        }
      }
    }
  } else {
    for (const m of s.modules) {
      for (const it of m.items) {
        scanText(s.id, `${it.id}.aim`, it.aim);
        scanText(s.id, `${it.id}.tb`, it.theoryBrief);
        it.formulas?.forEach((f, fi) => checkLatex(s.id, `${it.id}.f${fi}`, f.latex, true));
        it.steps.forEach((st, si) => scanText(s.id, `${it.id}.st${si}`, st));
        if (it.workedExample) {
          scanText(s.id, `${it.id}.we.prob`, it.workedExample.problem);
          it.workedExample.given.forEach((g, gi) => scanText(s.id, `${it.id}.we.g${gi}`, g));
          it.workedExample.steps.forEach((st, si) => {
            scanText(s.id, `${it.id}.we.s${si}.d`, st.detail);
            if (st.latex) checkLatex(s.id, `${it.id}.we.s${si}.l`, st.latex, true);
          });
          scanText(s.id, `${it.id}.we.ans`, it.workedExample.finalAnswer);
        }
        it.vivaQuestions.forEach((v, vi) => {
          scanText(s.id, `${it.id}.vq${vi}`, v.q);
          scanText(s.id, `${it.id}.va${vi}`, v.a);
        });
      }
    }
  }
}

console.log('=== KATEX AUDIT PER SUBJECT ===');
for (const [id, st] of Object.entries(perSubject)) {
  console.log(`  ${id.padEnd(20)} checked: ${String(st.checked).padStart(4)} | errors: ${st.errors}`);
}
console.log(`TOTAL CHECKED: ${checked} | TOTAL ERRORS: ${errors}`);

// Emit lightweight subjectCatalog.ts with exact item index for lazy Dashboard/Sidebar/Bookmarks
const catalogEntries = subjects.map((s) => {
  const items =
    s.kind === 'theory'
      ? s.modules.flatMap((m) =>
          m.questions.map((q) => ({ id: q.id, title: `M${m.moduleNumber} Q${q.number}: ${q.question}` }))
        )
      : s.modules.flatMap((m) =>
          m.items.map((it) => ({
            id: it.id,
            title: `Lab ${it.syllabusNumber || it.number}: ${it.title}`,
          }))
        );
  return {
    id: s.id,
    order: s.order,
    code: s.code,
    shortName: s.shortName,
    name: s.name,
    kind: s.kind,
    vertical: s.vertical,
    credits: s.credits,
    hours: s.hours,
    totalMarks: s.totalMarks,
    internalMarks: s.internalMarks,
    externalMarks: s.externalMarks,
    examDuration: s.examDuration,
    paperPattern: s.paperPattern,
    accentColor: s.accentColor,
    badgeColor: s.badgeColor,
    summary: s.summary,
    courseCodeNote: s.courseCodeNote,
    quizCount: s.quiz.length,
    items,
  };
});

const catalogCode = `import type { SubjectMeta } from '../types/syllabus';

export interface SubjectCatalogItem {
  id: string;
  title: string;
}

export interface SubjectCatalogEntry extends Omit<SubjectMeta, 'textbooks'> {
  quizCount: number;
  items: SubjectCatalogItem[];
}

// Auto-generated lightweight metadata catalog (no heavy Q&A/lab payloads bundled initially)
export const subjectCatalog: SubjectCatalogEntry[] = ${JSON.stringify(catalogEntries, null, 2)};
`;

writeFileSync('./src/data/subjectCatalog.ts', catalogCode, 'utf8');
console.log('Generated src/data/subjectCatalog.ts successfully!');

if (errors > 0) {
  process.exit(1);
}
