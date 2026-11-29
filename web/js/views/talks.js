import { h } from '../dom.js';
import { paths } from '../routes.js';

export function talksView(root) {
  root.append(
    h('p', {}, h('a', { href: paths.portal() }, '← 서비스 목록')),
    h('h1', {}, '발표 공개 영상 만들기'),
    h('p', {}, '슬라이드(PDF 또는 PPTX)와 발표자 녹화 영상을 올리면, 슬라이드를 넘긴 시점을 맞춰 슬라이드 중심 화면에 발표자를 왼쪽 아래 작게 넣은 공개용 영상을 만드는 서비스입니다.'),
    h('p', { class: 'muted' }, '아직 준비 중입니다. 요구 사항은 저장소의 docs/prd-talk-video.md에 있습니다.'),
  );
}

export function notFoundView(root) {
  root.append(
    h('h1', {}, '없는 화면입니다'),
    h('p', {}, h('a', { href: paths.portal() }, '서비스 목록으로 가기')),
  );
}
