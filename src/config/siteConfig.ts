/**
 * 외부 판매 페이지 연결 주소 (코드 한 곳에서 관리)
 * 비어 있거나 올바른 https:// 주소가 아니면 구매처 버튼 대신 준비 중 안내가 표시됩니다.
 */
export const EXTERNAL_PURCHASE_URL = 'https://example.com/';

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
      value: '톡톡 체험 스튜디오 (가상 장소)',
    },
    {
      label: '참여 방법',
      value:
        '시범 설정에서는 체험 공간에 도착한 뒤 안내 데스크에서 ‘톡톡펜 소리 카드 체험’을 요청하면 돼요.',
    },
  ],
} as const;
