import type { Condition, FormSchema, Rule } from '@chatflow/builder/api';
import { newAction } from '@chatflow/builder/model';
import { __, sprintf } from '@/lib/i18n';
import { isDisplay } from '@chatflow/shared/logic/fields';

/** A condition on one value (not a group). */
export type Predicate = Extract<Condition, { field: string }>;
export type Operator = Predicate['op'];
export type Source = NonNullable<Predicate['source']>;
export type ActionType = Rule['then']['action'];

export const OPERATORS: Operator[] = [
  'eq', 'neq', 'contains', 'not_contains', 'in', 'not_in', 'gt', 'gte', 'lt', 'lte', 'between',
  'is_empty', 'is_not_empty', 'starts_with', 'matches', 'date_before', 'date_after', 'age_gte',
];

export function operatorLabel(op: string): string {
  const labels: Record<string, string> = {
    eq: __('is'), neq: __('is not'), contains: __('contains'), not_contains: __('does not contain'), in: __('is one of'),
    not_in: __('is none of'), gt: __('is more than'), gte: __('is at least'), lt: __('is less than'), lte: __('is at most'),
    between: __('is between'), is_empty: __('is empty'), is_not_empty: __('is answered'), starts_with: __('starts with'),
    matches: __('matches the pattern'), date_before: __('is before'), date_after: __('is after'), age_gte: __('is at least (years old)'),
  };
  return labels[op] ?? op;
}

export function sourceLabel(source: Source): string {
  return { answer: __('Answer'), variable: __('Form variable'), hidden: __('Hidden value'), url: __('URL parameter') }[source];
}

export function actionLabel(action: ActionType): string {
  const labels: Record<ActionType, string> = {
    show: __('Show'), hide: __('Hide'), jump: __('Continue to'), require: __('Make required'), unrequire: __('Make optional'),
    end: __('End with'), set_variable: __('Set variable'),
  };
  return labels[action];
}

/** Operators that compare against no value, a list, or two values. */
export const noValue = (op: Operator) => op === 'is_empty' || op === 'is_not_empty';
export const listValue = (op: Operator) => op === 'in' || op === 'not_in';
export const rangeValue = (op: Operator) => op === 'between';

export function isPredicate(condition: Condition): condition is Predicate {
  return 'field' in condition;
}

/** The steps a condition can test: those that take an answer (not a statement, a summary or media). */
export function answerSteps(schema: FormSchema): FormSchema['steps'][number][] {
  return schema.steps.filter((step) => !isDisplay(step.type));
}

/** Questions answered with Yes or No: their answer is true or false, not text. */
export const isYesNo = (step?: { type: string }) => step?.type === 'yes_no' || step?.type === 'consent';

/** A new condition: on the answer to the step given (the one being edited) when it takes one, else on the first that does. */
export function newPredicate(schema: FormSchema, near?: string): Predicate {
  const asked = answerSteps(schema);
  const step = asked.find((item) => item.id === near || item.key === near) ?? asked[0] ?? schema.steps[0];
  return { field: step?.key ?? 'field', source: 'answer', op: 'eq', value: isYesNo(step) ? true : '' };
}

/** A new rule: "if (all of) this step's answer is …, go to the next step". */
export function newRule(schema: FormSchema, after?: string): Rule {
  return { if: { all: [newPredicate(schema, after)] }, then: newAction(schema, 'jump', after) };
}

/** A compared value as the author knows it: a choice by its label, true and false as Yes and No. */
function valueText(value: unknown, step?: FormSchema['steps'][number]): string {
  if (Array.isArray(value)) return value.map((item) => valueText(item, step)).join(', ');
  if (typeof value === 'boolean') return value ? __('Yes') : __('No');
  const option = step?.options?.find((item) => item.value === value);
  if (option) return option.label;
  return value === undefined || value === null ? '' : String(value);
}

/** "Email address is answered and (Plan is one of pro, team)". */
export function conditionText(condition: Condition, schema: FormSchema): string {
  if ('all' in condition || 'any' in condition) {
    const items = 'all' in condition ? condition.all : condition.any;
    if (!items.length) return __('always');
    const joined = items.map((item) => (isPredicate(item) ? conditionText(item, schema) : `(${conditionText(item, schema)})`));
    return joined.join('all' in condition ? ` ${__('and')} ` : ` ${__('or')} `);
  }
  const source = condition.source ?? 'answer';
  const step = source === 'answer' ? schema.steps.find((item) => item.key === condition.field) : undefined;
  const name = source === 'answer'
    ? (step?.label || condition.field)
    : `${sourceLabel(source)} ${condition.field}`;
  return noValue(condition.op) ? `${name} ${operatorLabel(condition.op)}` : `${name} ${operatorLabel(condition.op)} ${valueText(condition.value, step)}`;
}

/** "Continue to Email address", "End with Ending 2 · Thanks", "Set variable score + 5". */
export function actionText(then: Rule['then'], schema: FormSchema): string {
  if (then.action === 'set_variable') {
    const op = then.operation === 'add' ? '+' : then.operation === 'subtract' ? '−' : '=';
    return `${actionLabel('set_variable')} ${then.key} ${op} ${String(then.value)}`;
  }
  if (then.action === 'end') {
    const index = schema.endings.findIndex((ending) => ending.id === then.to);
    return index >= 0 ? sprintf(__('End with ending %d'), index + 1) : `${actionLabel('end')} ${then.to}`;
  }
  const step = schema.steps.find((item) => item.id === then.to);
  return `${actionLabel(then.action)} ${step ? step.label || step.key : then.to}`;
}
