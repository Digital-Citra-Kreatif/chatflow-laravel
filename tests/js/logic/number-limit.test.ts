import { expect, it } from 'vitest';
import type { Step } from '../../../resources/js/shared/contracts';
import { validateAnswer } from '../../../resources/js/shared/logic/fields';

it('refuses numbers the answers table cannot store, as the server does', () => {
  const step = { id: 's1', key: 'amount', type: 'number', label: 'Amount', messages: ['How much?'] } as Step;
  const codes = (value: number) => validateAnswer(step, value).map(issue => issue.code);
  expect(codes(99_999_999_999_999_990_000)).toEqual([]);
  expect(codes(1e20)).toEqual(['max']);
  expect(codes(-1e20)).toEqual(['min']);
  expect(codes(1e300)).toEqual(['max']);
});
