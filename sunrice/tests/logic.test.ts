import { describe, expect, it } from 'vitest';
import type { FormSchema } from '@chatflow/builder/api';
import { actionText, answerSteps, conditionText, newPredicate, newRule } from '@/lib/logic';

const schema = {
  steps: [
    { id: 's1', key: 'plan', label: 'Plan', type: 'single_choice', messages: [], required: true },
    { id: 's2', key: 'email', label: 'Email', type: 'email', messages: [], required: false },
  ],
  endings: [{ id: 'e1', type: 'message', messages: [] }, { id: 'e2', type: 'message', messages: [] }],
} as unknown as FormSchema;

describe('logic text', () => {
  it('describes nested conditions', () => {
    expect(conditionText({ all: [
      { field: 'email', op: 'is_not_empty' },
      { any: [{ field: 'plan', op: 'in', value: ['pro', 'team'] }, { field: 'score', source: 'variable', op: 'gte', value: 5 }] },
    ] }, schema)).toBe('Email is answered and (Plan is one of pro, team or Form variable score is at least 5)');
    expect(conditionText({ all: [] }, schema)).toBe('always');
  });

  it('describes actions', () => {
    expect(actionText({ action: 'jump', to: 's2' }, schema)).toBe('Continue to Email');
    expect(actionText({ action: 'end', to: 'e2' }, schema)).toBe('End with ending 2');
    expect(actionText({ action: 'set_variable', key: 'score', operation: 'add', value: 5 }, schema)).toBe('Set variable score + 5');
  });

  it('starts a rule that goes to the next step', () => {
    expect(newRule(schema, 's1')).toEqual({ if: { all: [{ field: 'plan', source: 'answer', op: 'eq', value: '' }] }, then: { action: 'jump', to: 's2' } });
  });

  it('tests the answer of the step being edited, and never a statement', () => {
    const withIntro = { ...schema, steps: [{ id: 's0', key: 'intro', label: 'Welcome', type: 'statement', messages: [], required: false }, ...schema.steps] } as unknown as FormSchema;
    expect(answerSteps(withIntro).map((step) => step.key)).toEqual(['plan', 'email']);
    // The first step is a statement: the first that takes an answer instead.
    expect(newPredicate(withIntro).field).toBe('plan');
    // On the step the rule is added to.
    expect(newRule(withIntro, 's2').if).toEqual({ all: [{ field: 'email', source: 'answer', op: 'eq', value: '' }] });
    // Added to a statement: the first answer, not the statement.
    expect(newPredicate(withIntro, 's0').field).toBe('plan');
  });

  it('ends after the last step instead of going back', () => {
    expect(newRule(schema, 's2').then).toEqual({ action: 'end', to: 'e1' });
  });

  it('compares a Yes/No question with Yes, and names choices by their label', () => {
    const asked = { ...schema, steps: [
      { id: 'y', key: 'vip', label: 'VIP', type: 'yes_no', messages: [] },
      { id: 'c', key: 'plan', label: 'Plan', type: 'single_choice', messages: [], options: [{ id: 'o', value: 'pro_1', label: 'Pro' }] },
    ] } as unknown as FormSchema;
    expect(newPredicate(asked)).toEqual({ field: 'vip', source: 'answer', op: 'eq', value: true });
    expect(conditionText({ any: [{ field: 'vip', op: 'eq', value: true }, { field: 'plan', op: 'eq', value: 'pro_1' }] }, asked)).toBe('VIP is Yes or Plan is Pro');
  });
});
