import type { Era } from '../types';

export const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

export const ERA_LABELS: Record<Era, string> = {
  golden: 'Golden Age',
  silver: 'Silver Age',
  bronze: 'Bronze Age',
  copper: 'Copper Age',
  modern: 'Modern Age',
};

/** Grades 9.0+ get the highlighted badge, everything else is neutral. */
export const gradeTone = (grade: string): 'primary' | 'neutral' => {
  const score = parseFloat(grade.split(' ').pop() ?? '');
  return !Number.isNaN(score) && score >= 9 ? 'primary' : 'neutral';
};
