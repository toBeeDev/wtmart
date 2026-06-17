// 헤더 내비 — 유형별 드롭다운 그룹.
// 실제 카테고리는 메인 그리드 필터(?category=)로, 2차 기능은 준비중 페이지로 연결.
export type NavLink = { label: string; href: string; soon?: boolean };
export type NavMenu = { label: string; items: NavLink[] };

export const NAV_MENUS: NavMenu[] = [
  {
    label: "무전기",
    items: [
      { label: "생활용 무전기", href: "/?category=생활용#products" },
      { label: "업무용 무전기", href: "/?category=업무용#products" },
      { label: "LTE 무전기", href: "/?category=LTE#products" },
    ],
  },
  {
    label: "악세서리",
    items: [
      { label: "이어마이크", href: "/?category=악세서리#products" },
      { label: "충전 거치대", href: "/?category=악세서리#products" },
      { label: "충전가방", href: "/?category=악세서리#products" },
    ],
  },
  {
    label: "서비스",
    items: [
      { label: "무전기 렌탈", href: "/coming-soon?title=무전기+렌탈", soon: true },
      { label: "중고 무전기", href: "/coming-soon?title=중고+무전기", soon: true },
      { label: "전용 결제창", href: "/coming-soon?title=전용+결제창", soon: true },
    ],
  },
];
