import { h } from '../dom.js';
import { SERVICES } from '../routes.js';

export function portalView(root) {
  root.append(
    h('div', { class: 'page-head' }, h('h1', {}, 'AWSKRUG 마케팅 서비스')),
    h('p', { class: 'muted' }, '밋업 발표 영상으로 홍보용 콘텐츠를 만드는 도구 모음입니다. 사용할 서비스를 고르세요.'),
    h('ul', { class: 'service-grid' }, SERVICES.map(serviceCard)),
  );
}

function serviceCard(s) {
  const ready = s.status === 'available';
  const body = [
    h('h2', {}, s.title),
    h('p', {}, s.description),
    ready ? h('span', { class: 'button primary' }, '열기') : h('span', { class: 'badge' }, '준비 중'),
  ];
  return h('li', { class: `service-card${ready ? '' : ' planned'}` },
    ready ? h('a', { href: s.href }, ...body) : h('div', { 'aria-disabled': 'true' }, ...body));
}
