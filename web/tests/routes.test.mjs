import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, paths, SERVICES } from '../js/routes.js';

test('포털과 서비스 경로', () => {
  assert.deepEqual(parseRoute(''), { name: 'portal', params: {} });
  assert.deepEqual(parseRoute('#/'), { name: 'portal', params: {} });
  assert.deepEqual(parseRoute('#/shorts'), { name: 'shortsJobs', params: {} });
  assert.deepEqual(parseRoute('#/shorts/new'), { name: 'shortsNew', params: {} });
  assert.deepEqual(parseRoute('#/shorts/jobs/a%2Fb'), { name: 'shortsJob', params: { id: 'a/b' } });
  assert.deepEqual(parseRoute('#/talks'), { name: 'talks', params: {} });
  assert.equal(parseRoute('#/nope').name, 'notFound');
  assert.equal(parseRoute('#/shorts/jobs/%E0%A4%A').name, 'shortsJobs');
});

test('예전 쇼츠 주소는 새 주소로 바뀐다', () => {
  assert.deepEqual(parseRoute('#/new'), { name: 'shortsNew', params: {}, redirect: '#/shorts/new' });
  assert.deepEqual(parseRoute('#/jobs/abc'), { name: 'shortsJob', params: { id: 'abc' }, redirect: '#/shorts/jobs/abc' });
});

test('주소 만들기와 서비스 목록', () => {
  assert.equal(paths.shortsJob('a b'), '#/shorts/jobs/a%20b');
  for (const s of SERVICES) assert.notEqual(parseRoute(s.href).name, 'notFound');
  assert.deepEqual(SERVICES.map((s) => s.status), ['available', 'planned']);
});
