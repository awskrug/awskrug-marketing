// 해시 경로 해석과 주소 만들기. 화면 모듈은 경로 문자열을 직접 쓰지 않고 이 함수들을 쓴다.

export const paths = {
  portal: () => '#/',
  shortsJobs: () => '#/shorts',
  shortsNew: () => '#/shorts/new',
  shortsJob: (id) => `#/shorts/jobs/${encodeURIComponent(id)}`,
  talks: () => '#/talks',
};

// 포털 첫 화면에 보이는 하부 서비스 목록. 새 서비스는 여기에 항목을 더하고 parseRoute에 경로를 더한다.
export const SERVICES = [
  {
    id: 'shorts',
    title: '쇼츠 자동 생성',
    description: '밋업 발표 영상을 올리면 전사와 AI 구간 추천을 거쳐 1분 안팎의 세로 쇼츠를 만듭니다.',
    href: paths.shortsJobs(),
    status: 'available',
  },
  {
    id: 'talks',
    title: '발표 공개 영상 만들기',
    description: '슬라이드와 발표자 녹화 영상을 맞춰 슬라이드 중심 화면에 발표자를 왼쪽 아래 작게 넣은 공개용 영상을 만듭니다.',
    href: paths.talks(),
    status: 'planned',
  },
];

function decode(part) {
  try {
    return decodeURIComponent(part);
  } catch {
    return null;
  }
}

// 돌려주는 값: { name, params, redirect? }. redirect가 있으면 그 주소로 바꾼다(예전 주소 호환).
export function parseRoute(hash) {
  const h = !hash || hash === '#' ? '#/' : hash;
  if (h === '#/') return { name: 'portal', params: {} };
  if (h === '#/shorts') return { name: 'shortsJobs', params: {} };
  if (h === '#/shorts/new') return { name: 'shortsNew', params: {} };
  if (h === '#/talks') return { name: 'talks', params: {} };
  let m = h.match(/^#\/shorts\/jobs\/([^/]+)$/);
  if (m) {
    const id = decode(m[1]);
    return id ? { name: 'shortsJob', params: { id } } : { name: 'shortsJobs', params: {} };
  }
  // 포털 도입 전의 쇼츠 주소
  if (h === '#/new') return { name: 'shortsNew', params: {}, redirect: paths.shortsNew() };
  m = h.match(/^#\/jobs\/([^/]+)$/);
  if (m) {
    const id = decode(m[1]);
    if (id) return { name: 'shortsJob', params: { id }, redirect: paths.shortsJob(id) };
  }
  return { name: 'notFound', params: {} };
}
