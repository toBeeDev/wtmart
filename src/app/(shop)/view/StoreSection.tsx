const ADDRESS = "서울특별시 용산구 새창로 181, 선인상가 21동 1층 199호";
const MAP_QUERY = "서울특별시 용산구 새창로 181 선인상가";
// 선인상가(용산) 좌표 — 실제 매장 위치 확정 시 교체
const LAT = 37.5338;
const LNG = 126.9676;

export function StoreSection() {
  // API 키 없이 임베드 가능한 OpenStreetMap (마커 포함)
  const bbox = `${LNG - 0.006},${LAT - 0.004},${LNG + 0.006},${LAT + 0.004}`;
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${LAT},${LNG}`;
  const mapLink = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}`;

  return (
    <div className="grid overflow-hidden rounded-[16px] border border-border lg:grid-cols-2">
      {/* 좌측 정보 패널 */}
      <div className="flex flex-col justify-center bg-brand-soft/40 p-8 sm:p-12">
        <p className="eyebrow text-brand">OFFLINE SHOP</p>
        <h3 className="display mt-3 text-[1.8rem] font-bold leading-tight sm:text-[2.2rem]">
          무전기마트 직영매장
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-2">
          매장에서는 고객 여러분을 따뜻하게 맞이하고, 무전기 구매를 위한 맞춤형 컨설팅을 제공해드립니다.
        </p>

        <dl className="mt-7 space-y-3 text-sm">
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-ink">운영시간</dt>
            <dd className="text-ink-2">평일 09:00–18:30 (주말·공휴일 휴무)</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-ink">주소</dt>
            <dd className="text-ink-2">{ADDRESS}</dd>
          </div>
          <div className="flex gap-3">
            <dt className="w-16 shrink-0 font-semibold text-ink">전화</dt>
            <dd className="text-ink-2">1600-0000</dd>
          </div>
        </dl>

        <a
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !rounded-full mt-8 w-fit !px-7"
        >
          길찾기 <span aria-hidden>→</span>
        </a>
      </div>

      {/* 우측 지도 */}
      <div className="relative min-h-[320px] bg-bg lg:min-h-[420px]">
        <iframe
          src={mapSrc}
          title="무전기마트 직영매장 위치"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    </div>
  );
}
