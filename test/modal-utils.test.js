import test from 'node:test';
import assert from 'node:assert/strict';
import { createLayerStack, tabWrapTarget } from '../src/modal-utils.js';

test('only the topmost layer closes', () => {
  const stack = createLayerStack();
  const calls = [];
  const first = stack.add(() => calls.push('first'));
  const second = stack.add(() => calls.push('second'));
  assert.equal(stack.isTop(second), true);
  assert.equal(stack.closeTop(), true);
  assert.deepEqual(calls, ['second']);
  stack.remove(second);
  assert.equal(stack.isTop(first), true);
  stack.closeTop();
  assert.deepEqual(calls, ['second', 'first']);
});

test('Tab wraps at the final focus target', () => {
  const first = {};
  const last = {};
  let prevented = false;
  const event = { key: 'Tab', shiftKey: false, preventDefault() { prevented = true; } };
  assert.equal(tabWrapTarget(event, [first, last], last), first);
  assert.equal(prevented, true);
});

test('Shift+Tab wraps at the first focus target', () => {
  const first = {};
  const last = {};
  let prevented = false;
  const event = { key: 'Tab', shiftKey: true, preventDefault() { prevented = true; } };
  assert.equal(tabWrapTarget(event, [first, last], first), last);
  assert.equal(prevented, true);
});
