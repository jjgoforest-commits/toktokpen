/**
 * 외부 판매 페이지 연결 주소 (코드 한 곳에서 관리)
 * 비어 있거나 올바른 https:// 주소가 아니면 구매처 버튼 대신 준비 중 안내가 표시됩니다.
 */
export const EXTERNAL_PURCHASE_URL = 'https://example.com/';

/**
 * 체험 신청 구글폼 연결 주소 (코드 한 곳에서 관리)
 * 실제 구글폼 주소(예: https://docs.google.com/forms/d/e/.../viewform)로 교체해 사용할 수 있습니다.
 */
export const GOOGLE_FORM_APPLY_URL =
  'https://docs.google.com/forms/d/1Ml_YVN4f61kBTwWKBLbElEa2FoZW6F-gX6OHkEOeqhI/edit';

export function isValidHttpsUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export interface VisualAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  fallbackText: string;
}

export const HERO_IMAGE: VisualAsset = {
  id: 'gd-pen-capsule',
  src: '/assets/aistudio/GD_Pen_18ff6071.png',
  alt: '톡톡펜 캐릭터가 담긴 연두빛 캡슐 형태의 첫 화면 제품 이미지',
  title: '톡톡펜 시그니처 비주얼',
  caption: '톡톡펜 세계관을 담은 첫 화면 대표 이미지',
  fallbackText: '톡톡펜 제품 이미지',
};

export const COMPARISON_IMAGES = {
  before: {
    src: '/assets/aistudio/before_design_sketch.webp',
    alt: '미래형 쿠페 연필 디자인 시안',
    label: '디자인 시안',
    fallbackText: '이미지를 불러오지 못했습니다',
  },
  after: {
    src: '/assets/aistudio/after_coupe_render.webp',
    alt: '미래형 쿠페 실사 렌더링',
    label: '실제 완성품',
    fallbackText: '이미지를 불러오지 못했습니다',
  },
} as const;

export const HARDWARE_IMAGE: VisualAsset = {
  id: 'gd-pen-hardware',
  src: '/assets/aistudio/gd_pen_____8ce119f3.png',
  alt: '톡톡펜 스타터 블랙 모델의 정면, 측면, 상단, 하단 단자 및 버튼 디테일 시안',
  title: '톡톡펜 스타터 다각도 디자인',
  caption: '손에 감기는 유선형 바디와 측면 버튼 · 하단 단자 구성',
  fallbackText: '톡톡펜 제품 이미지',
};

export const CARD_CHARACTER_IMAGE: VisualAsset = {
  id: 'character-card',
  src: '/assets/aistudio/___2_e4a87582.jpg',
  alt: '별 장식이 있는 파란 구름 머리를 한 귀여운 톡톡펜 체험 카드 캐릭터 이미지',
  title: '체험 그림 카드 캐릭터',
  caption: '카드의 그림을 톡 누르면 캐릭터에 맞는 소리가 재생돼요',
  fallbackText: '톡톡펜 체험 캐릭터 이미지',
};

export const PEN_LINEUP_IMAGE: VisualAsset = {
  id: 'pen-lineup',
  src: '/assets/aistudio/Toktokpen._8f0b8c89.png',
  alt: '학습용 사운드 펜 세 가지 형태를 나란히 비교한 참고 이미지',
  title: '사운드 펜 형태 레퍼런스',
  caption: '버튼형 · 디스플레이형 · 직관형 등 다양한 사운드 펜 구성',
  fallbackText: '톡톡펜 형태 참고 이미지',
};

export const PRODUCT_DATA = {
  name: '톡톡펜',
  modelName: '톡톡펜 스타터',
  features: [
    '전용 체험 카드의 그림을 펜으로 톡 누르면 그림에 맞는 소리가 나와요.',
    '낱말 카드의 글자를 누르면 낱말의 발음을 들을 수 있어요.',
    '같은 곳을 다시 누르면 소리나 발음을 반복해서 들을 수 있어요.',
  ],
} as const;

const EXPERIENCE_MAP_QUERY = '경기도 의왕시 계원대학로 28';

export const EXPERIENCE_LOCATION = {
  studioName: '톡톡 체험 스튜디오',
  address: '경기도 의왕시 계원대학로 28, 305호',
  mapQuery: EXPERIENCE_MAP_QUERY,
  naverMapUrl: `https://map.naver.com/p/search/${encodeURIComponent(EXPERIENCE_MAP_QUERY)}`,
  guideNote:
    '도착 후 305호 안내 데스크에서 ‘톡톡펜 소리 카드 체험’을 말씀해 주세요.',
} as const;

export const EXPERIENCE_DATA = {
  title: '톡톡펜 소리 카드 체험',
  details: [
    {
      label: '체험 내용',
      value:
        '그림 카드 세 장을 톡톡펜으로 눌러 소리를 들어 보고, 낱말 카드로 발음을 따라 해 보는 약 10분 체험이에요.',
    },
    {
      label: '체험 장소',
      value: `${EXPERIENCE_LOCATION.studioName} (${EXPERIENCE_LOCATION.address})`,
    },
    {
      label: '참여 방법',
      value:
        '시범 설정에서는 체험 공간에 도착한 뒤 안내 데스크에서 ‘톡톡펜 소리 카드 체험’을 요청하면 돼요.',
    },
  ],
} as const;

export const OPEN_GRAPH_DATA = {
  siteName: '톡톡펜 제품·체험 안내',
  title: '톡톡펜 제품·체험 안내 – 톡톡펜 스타터 및 소리 카드 체험',
  description:
    '제품 소개부터 체험 참여 방법까지 한곳에서 확인하세요. 톡톡펜 스타터 특징과 소리 카드 체험 안내 페이지입니다.',
  image: '/assets/aistudio/gd_pen_____8ce119f3.png',
  imageAlt: '톡톡펜 스타터 제품 다각도 디자인 및 소리 카드 체험 안내 대표 이미지',
} as const;

export const BACKGROUND_MUSIC = {
  src: '/assets/aistudio/________48de5a5d.mp3',
  label: '배경음악',
} as const;

export interface MenuFlipCardItem {
  id: 'gd-glow-pen' | 'gajapang-pen' | 'rainbow-pen' | 'experience-cards';
  name: string;
  subName?: string;
  description: string;
  price: string;
}

export const MENU_FLIP_CARDS: readonly MenuFlipCardItem[] = [
  {
    id: 'gd-glow-pen',
    name: 'GD 발광펜',
    description: '빛과 소리로 배우는 펜',
    price: '55,500원',
  },
  {
    id: 'gajapang-pen',
    name: '가자팡펜',
    description: '톡 누르면 소리가 나요',
    price: '43,000원',
  },
  {
    id: 'rainbow-pen',
    name: '무지개펜',
    description: '다채로운 색감 사운드 펜',
    price: '43,500원',
  },
  {
    id: 'experience-cards',
    name: '체험카드 set',
    subName: '100장',
    description: '그림·낱말 카드 풀세트',
    price: '20,000원',
  },
] as const;
