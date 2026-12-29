import type { Plan } from '../content/types';

const comparisonLabel = (label: string) => label === 'Website' ? 'Websites' : label;

/** Union of spec labels across plans, in first-seen order, for comparison tables. */
export function comparisonLabels(plans: Plan[]): string[] {
  const labels: string[] = [];
  for (const plan of plans) {
    for (const spec of plan.specs) {
      const label = comparisonLabel(spec.label);
      if (!labels.includes(label)) labels.push(label);
    }
  }
  return labels;
}

/** A plan's value for a given comparison row, or a dash when it does not list it. */
export function comparisonValue(plan: Plan, label: string): string {
  return plan.specs.find((spec) => comparisonLabel(spec.label) === comparisonLabel(label))?.value ?? '—';
}
