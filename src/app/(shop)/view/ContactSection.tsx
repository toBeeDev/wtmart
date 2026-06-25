"use client";

import { useState } from "react";
import { Reveal } from "@/shared/components/Reveal";

const ADDRESS = "서울특별시 용산구 새창로 181, 선인상가 21동 1199호";
const MAP_QUERY = "서울특별시 용산구 새창로 181 선인상가";
const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&output=embed`;

type Channel = {
  key: string;
  label: string;
  icon: React.ReactNode;
  value: string;
  href: string;
  desc: string;
};

const CHANNELS: Channel[] = [
  {
    key: "phone",
    label: "전화 문의",
    icon: <PhoneIcon />,
    value: "010-4920-0778",
    href: "tel:01049200778",
    desc: "평일 09:30 – 18:00, 상담·주문 전화로 가장 빠르게 안내드립니다.",
  },
  {
    key: "email",
    label: "이메일 문의",
    icon: <MailIcon />,
    value: "wtmart@daum.net",
    href: "mailto:wtmart@daum.net",
    desc: "대량구매·렌탈 견적이나 제휴 제안은 이메일로 보내주시면 담당자가 확인 후 회신드립니다.",
  },
];

export function ContactSection() {
  const [active, setActive] = useState(CHANNELS[0].key);
  const channel = CHANNELS.find((c) => c.key === active) ?? CHANNELS[0];

  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        {/* 헤더 */}
        <Reveal>
          <p className="eyebrow text-brand">CONTACT</p>
          <h2 className="display mt-4 text-[1.9rem] font-bold leading-tight text-ink sm:text-[2.4rem]">
            문의 / 오시는 길
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-2">
            대량구매·렌탈부터 매장 방문까지, 편하게 문의 주세요.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* 지도 */}
          <Reveal className="overflow-hidden rounded-xl border border-border bg-bg">
            <iframe
              src={MAP_SRC}
              title="무전기마트 오시는 길"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full sm:h-[420px]"
            />
          </Reveal>

          {/* 문의 영역 */}
          <Reveal delay={0.1} className="flex flex-col">
            {/* 오시는 길 */}
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-soft text-ink">
                <PinIcon />
              </span>
              <div>
                <p className="text-xs text-muted">오시는 길</p>
                <p className="mt-0.5 text-[15px] font-semibold text-ink">{ADDRESS}</p>
              </div>
            </div>

            {/* 문의 채널 탭 */}
            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {CHANNELS.map((c) => {
                const on = active === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setActive(c.key)}
                    aria-pressed={on}
                    className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      on
                        ? "border-ink bg-ink text-surface"
                        : "border-border text-ink-2 hover:border-ink hover:text-ink"
                    }`}
                  >
                    {c.icon}
                    {c.label}
                  </button>
                );
              })}
            </div>

            {/* 선택된 채널 패널 */}
            <div className="mt-4 rounded-xl border border-border bg-bg/60 p-6">
              <p className="text-sm leading-relaxed text-ink-2">{channel.desc}</p>
              <a
                href={channel.href}
                className="mt-4 inline-flex items-center gap-2 text-lg font-bold text-ink transition-colors hover:text-brand"
              >
                {channel.value}
                <span aria-hidden className="text-base">↗</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PinIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
