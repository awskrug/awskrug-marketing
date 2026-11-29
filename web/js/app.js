import { h, clear } from './dom.js';
import { getMe, logout, setUnauthorizedHandler } from './api.js';
import { safeUrl } from './status.js';
import { loginView } from './views/login.js';
import { jobsView } from './views/jobs.js';
import { newJobView } from './views/newjob.js';
import { jobView } from './views/job.js';
import { portalView } from './views/portal.js';
import { talksView, notFoundView } from './views/talks.js';
import { parseRoute } from './routes.js';

const VIEWS = {
  portal: portalView,
  shortsJobs: jobsView,
  shortsNew: newJobView,
  shortsJob: jobView,
  talks: talksView,
  notFound: notFoundView,
};

const app = document.getElementById('app');
const userBox = document.getElementById('user');
let me = null;
let cleanup = null;
let loginShown = false;

function show(view, params) {
  if (cleanup) cleanup();
  cleanup = null;
  clear(app);
  loginShown = view === loginView;
  cleanup = view(app, params) ?? null;
}

function showLogin() {
  me = null;
  renderUser();
  if (!loginShown) show(loginView, { error: new URLSearchParams(location.search).get('error') });
}

function renderUser() {
  clear(userBox);
  if (!me) return;
  const avatar = safeUrl(me.avatarUrl);
  // DOM의 append는 null을 "null" 글자로 붙이므로 h()로 감싸 null을 건너뛴다.
  userBox.append(h('span', { class: 'user-box' },
    avatar ? h('img', { class: 'avatar', src: avatar, alt: '', width: 28, height: 28 }) : null,
    h('span', { class: 'login-name' }, me.login),
    h('button', { type: 'button', class: 'button', onclick: onLogout }, '로그아웃'),
  ));
}

async function onLogout() {
  try {
    await logout();
  } catch {
    // 401이면 이미 로그인 화면으로 바뀐다. 다른 오류여도 화면은 로그아웃 상태로 둔다.
  }
  showLogin();
}

function route() {
  if (!me) return;
  const r = parseRoute(location.hash);
  if (r.redirect) {
    history.replaceState(null, '', r.redirect);
  }
  show(VIEWS[r.name], { ...r.params, login: me.login });
}

async function start() {
  setUnauthorizedHandler(showLogin);
  try {
    me = await getMe();
  } catch (e) {
    if (e.status !== 401) {
      clear(app);
      app.append(
        h('p', { class: 'error', role: 'alert' }, e.message),
        h('button', { type: 'button', class: 'button', onclick: () => location.reload() }, '다시 시도'),
      );
    }
    return;
  }
  renderUser();
  route();
}

window.addEventListener('hashchange', route);
start();
