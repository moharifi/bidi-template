import test from 'node:test';
import assert from 'node:assert/strict';
import {bidi, isolate, template, stripDirection} from '../index.js';

test('punctuation stays outside interpolated runs', () => {
  assert.equal(bidi`رقم الطلب: ${'A-24'}.`, 'رقم الطلب: \u2068A-24\u2069.');
});
test('direction can differ between fields', () => {
  const label = template('rtl','ltr');
  assert.equal(label`${'محمد'} (${'+123'})`, '\u2067محمد\u2069 (\u2066+123\u2069)');
});
test('leaves literal template text alone', () => {
  assert.equal(bidi`مرحبا!`, 'مرحبا!');
  assert.equal(bidi`a${''}b`, 'ab');
});
test('newlines are outside complete isolate pairs', () => {
  assert.equal(isolate('أ\r\n\nب\u2029','rtl'),'\u2067أ\u2069\r\n\n\u2067ب\u2069\u2029');
});
test('removes old direction controls without dropping joiners or marks', () => {
  assert.equal(stripDirection('\u061c\u200fرَ\u200dي\u202eم\u2069'),'رَ\u200dيم');
  assert.equal(isolate(isolate('ABC','rtl'),'ltr'),isolate('ABC','ltr'));
});
test('handles zero and bigint', () => {
  assert.equal(stripDirection(bidi`${0}/${123n}`),'0/123');
});
test('rejects invalid directions, surplus hints and missing data', () => {
  assert.throws(()=>isolate('abc','unknown'),RangeError);
  assert.throws(()=>template('ltr','auto')`${1}`,RangeError);
  assert.throws(()=>bidi`${null}`,TypeError);
});
test('literal data is not HTML encoded', () => {
  assert.equal(stripDirection(isolate('<b>ريم</b>')),'<b>ريم</b>');
});
