import type { AnySubject, SubjectId } from '../types/syllabus';

const subjectCache = new Map<SubjectId, AnySubject>();

const loaders: Record<SubjectId, () => Promise<AnySubject>> = {
  pm: () => import('./subjects/pm').then((m) => m.pmSubject),
  cs: () => import('./subjects/cs').then((m) => m.csSubject),
  dabi: () => import('./subjects/dabi').then((m) => m.dabiSubject),
  ism: () => import('./subjects/ism').then((m) => m.ismSubject),
  nm2: () => import('./subjects/nm2').then((m) => m.nm2Subject),
  ee2: () => import('./subjects/ee2').then((m) => m.ee2Subject),
  'dabi-cs-prac': () => import('./subjects/dabiCsPractical').then((m) => m.dabiCsPractical),
  'cloud-testing-prac': () =>
    import('./subjects/cloudTestingPractical').then((m) => m.cloudTestingPractical),
  'gis-prac': () => import('./subjects/gisPractical').then((m) => m.gisPractical),
  'nm2-prac': () => import('./subjects/nm2Practical').then((m) => m.nm2Practical),
};

export function getCachedSubject(id: SubjectId): AnySubject | undefined {
  return subjectCache.get(id);
}

export async function loadSubject(id: SubjectId): Promise<AnySubject> {
  const cached = subjectCache.get(id);
  if (cached) return cached;
  const loaded = await loaders[id]();
  subjectCache.set(id, loaded);
  return loaded;
}

export async function loadAllSubjects(): Promise<AnySubject[]> {
  const ids = Object.keys(loaders) as SubjectId[];
  return Promise.all(ids.map((id) => loadSubject(id)));
}
